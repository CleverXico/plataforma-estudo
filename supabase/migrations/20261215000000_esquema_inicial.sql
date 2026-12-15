
create extension if not exists pgcrypto with schema extensions;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  papel text not null check (papel in ('aluno','professor','encarregado','admin')),
  nome text not null,
  ano int check (ano between 1 and 12),
  utilizador text unique,
  encarregado_id uuid references public.profiles(id) on delete set null,
  pontos int not null default 0,
  termos_aceites_em timestamptz,
  criado_em timestamptz not null default now()
);

create table public.disciplinas (
  id text primary key,
  nome text not null
);
insert into public.disciplinas values ('portugues','Português'),('matematica','Matemática');

create table public.temas (
  id uuid primary key default gen_random_uuid(),
  disciplina_id text not null references public.disciplinas(id),
  ano int not null check (ano between 1 and 12),
  dominio text not null,
  titulo text not null,
  ordem int not null default 0,
  unique (disciplina_id, ano, titulo)
);

create table public.resumos (
  id uuid primary key default gen_random_uuid(),
  tema_id uuid not null references public.temas(id) on delete cascade,
  conteudo text not null,
  origem text not null default 'ia' check (origem in ('ia','professor')),
  autor_id uuid references public.profiles(id) on delete set null,
  estado text not null default 'pendente' check (estado in ('pendente','aprovado','rejeitado')),
  criado_em timestamptz not null default now()
);

create table public.exercicios (
  id uuid primary key default gen_random_uuid(),
  tema_id uuid not null references public.temas(id) on delete cascade,
  enunciado text not null,
  opcoes jsonb not null,
  correta int not null,
  explicacao text,
  origem text not null default 'ia' check (origem in ('ia','professor')),
  autor_id uuid references public.profiles(id) on delete set null,
  estado text not null default 'pendente' check (estado in ('pendente','aprovado','rejeitado')),
  criado_em timestamptz not null default now()
);

create table public.respostas (
  id bigint generated always as identity primary key,
  aluno_id uuid not null references public.profiles(id) on delete cascade,
  exercicio_id uuid not null references public.exercicios(id) on delete cascade,
  escolha int not null,
  certa boolean not null,
  criado_em timestamptz not null default now()
);
create index on public.respostas (aluno_id);
create index on public.respostas (exercicio_id);
create index on public.exercicios (tema_id);
create index on public.resumos (tema_id);
create index on public.temas (disciplina_id, ano);
create index on public.profiles (encarregado_id);

-- Funções auxiliares
create or replace function public.meu_papel() returns text
language sql stable security definer set search_path = public as
$$ select papel from public.profiles where id = auth.uid() $$;

create or replace function public.e_admin() returns boolean
language sql stable security definer set search_path = public as
$$ select coalesce((select papel = 'admin' from public.profiles where id = auth.uid()), false) $$;

-- RLS
alter table public.profiles enable row level security;
alter table public.disciplinas enable row level security;
alter table public.temas enable row level security;
alter table public.resumos enable row level security;
alter table public.exercicios enable row level security;
alter table public.respostas enable row level security;

create policy "perfil próprio, educandos ou admin" on public.profiles for select to authenticated
  using (id = auth.uid() or encarregado_id = auth.uid() or public.e_admin());

create policy "disciplinas visíveis" on public.disciplinas for select to anon, authenticated using (true);
create policy "temas visíveis" on public.temas for select to anon, authenticated using (true);

create policy "resumos aprovados, próprios ou admin" on public.resumos for select to authenticated
  using (estado = 'aprovado' or autor_id = auth.uid() or public.e_admin());
create policy "professor submete resumo" on public.resumos for insert to authenticated
  with check (autor_id = auth.uid() and estado = 'pendente' and origem = 'professor'
              and public.meu_papel() in ('professor','admin'));
create policy "admin insere resumo" on public.resumos for insert to authenticated with check (public.e_admin());
create policy "admin altera resumo" on public.resumos for update to authenticated using (public.e_admin()) with check (public.e_admin());
create policy "admin apaga resumo" on public.resumos for delete to authenticated using (public.e_admin());

create policy "exercícios aprovados, próprios ou admin" on public.exercicios for select to authenticated
  using (estado = 'aprovado' or autor_id = auth.uid() or public.e_admin());
create policy "professor submete exercício" on public.exercicios for insert to authenticated
  with check (autor_id = auth.uid() and estado = 'pendente' and origem = 'professor'
              and public.meu_papel() in ('professor','admin'));
create policy "admin insere exercício" on public.exercicios for insert to authenticated with check (public.e_admin());
create policy "admin altera exercício" on public.exercicios for update to authenticated using (public.e_admin()) with check (public.e_admin());
create policy "admin apaga exercício" on public.exercicios for delete to authenticated using (public.e_admin());

-- A resposta certa não é legível diretamente pelos alunos
revoke select on public.exercicios from anon, authenticated;
grant select (id, tema_id, enunciado, opcoes, origem, autor_id, estado, criado_em) on public.exercicios to authenticated;

create policy "respostas próprias, dos educandos ou admin" on public.respostas for select to authenticated
  using (aluno_id = auth.uid()
         or exists (select 1 from public.profiles p where p.id = respostas.aluno_id and p.encarregado_id = auth.uid())
         or public.e_admin());
revoke insert, update, delete on public.respostas from anon, authenticated;
revoke insert, update, delete on public.profiles from anon, authenticated;

-- Responder a um exercício (corrige e atribui pontos)
create or replace function public.responder(p_exercicio uuid, p_escolha int)
returns json language plpgsql security definer set search_path = public as $$
declare
  v_ex public.exercicios;
  v_certa boolean;
  v_ja_certa boolean;
  v_pontos int := 0;
begin
  if auth.uid() is null then raise exception 'Sessão inválida'; end if;
  select * into v_ex from public.exercicios where id = p_exercicio and estado = 'aprovado';
  if not found then raise exception 'Exercício não encontrado'; end if;
  v_certa := (v_ex.correta = p_escolha);
  select exists(select 1 from public.respostas where aluno_id = auth.uid() and exercicio_id = p_exercicio and certa)
    into v_ja_certa;
  insert into public.respostas (aluno_id, exercicio_id, escolha, certa) values (auth.uid(), p_exercicio, p_escolha, v_certa);
  if v_certa and not v_ja_certa then
    v_pontos := 10;
    update public.profiles set pontos = pontos + v_pontos where id = auth.uid();
  end if;
  return json_build_object('certa', v_certa, 'correta', v_ex.correta, 'explicacao', v_ex.explicacao, 'pontos', v_pontos);
end $$;
revoke execute on function public.responder(uuid, int) from public, anon;
grant execute on function public.responder(uuid, int) to authenticated;

-- Criação de contas (sem confirmação por email; modelo Escola Virtual)
create or replace function public._criar_utilizador(p_email text, p_password text, p_meta jsonb)
returns uuid language plpgsql security definer set search_path = public, extensions, auth as $$
declare v_id uuid := gen_random_uuid();
begin
  if length(p_password) < 8 then raise exception 'A palavra-passe deve ter pelo menos 8 caracteres'; end if;
  if exists (select 1 from auth.users where lower(email) = lower(p_email)) then
    raise exception 'Já existe uma conta com este email ou nome de utilizador';
  end if;
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change, email_change_token_current, reauthentication_token, phone_change, phone_change_token)
  values ('00000000-0000-0000-0000-000000000000', v_id, 'authenticated', 'authenticated', lower(p_email),
    crypt(p_password, gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}'::jsonb, p_meta, now(), now(),
    '', '', '', '', '', '', '', '');
  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), v_id, v_id::text,
    jsonb_build_object('sub', v_id::text, 'email', lower(p_email), 'email_verified', true),
    'email', now(), now(), now());
  return v_id;
end $$;
revoke execute on function public._criar_utilizador(text, text, jsonb) from public, anon, authenticated;

-- Registo de encarregado ou professor (público)
create or replace function public.registar_conta(p_email text, p_password text, p_nome text, p_papel text, p_aceita_termos boolean)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  if p_papel not in ('encarregado','professor') then raise exception 'Perfil inválido'; end if;
  if not coalesce(p_aceita_termos, false) then raise exception 'É necessário aceitar os termos e a política de privacidade'; end if;
  if p_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Email inválido'; end if;
  if length(trim(p_nome)) < 2 then raise exception 'Indique o nome'; end if;
  v_id := public._criar_utilizador(p_email, p_password, jsonb_build_object('nome', p_nome, 'papel', p_papel));
  insert into public.profiles (id, papel, nome, termos_aceites_em) values (v_id, p_papel, trim(p_nome), now());
  return v_id;
end $$;
grant execute on function public.registar_conta(text, text, text, text, boolean) to anon, authenticated;

-- Encarregado cria conta do educando
create or replace function public.criar_educando(p_nome text, p_ano int, p_utilizador text, p_email text, p_password text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_login text; v_util text;
begin
  if public.meu_papel() not in ('encarregado','admin') then raise exception 'Apenas encarregados de educação podem criar contas de alunos'; end if;
  if p_ano not between 1 and 12 then raise exception 'Ano escolar inválido'; end if;
  if length(trim(p_nome)) < 2 then raise exception 'Indique o nome do educando'; end if;
  v_util := nullif(lower(trim(coalesce(p_utilizador, ''))), '');
  if v_util is not null and v_util !~ '^[a-z0-9._-]{3,30}$' then
    raise exception 'O nome de utilizador só pode ter letras minúsculas, números, ponto, hífen ou sublinhado (3 a 30 caracteres)';
  end if;
  if nullif(trim(coalesce(p_email,'')), '') is not null then
    v_login := lower(trim(p_email));
    if v_login !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Email inválido'; end if;
  elsif v_util is not null then
    if exists (select 1 from public.profiles where utilizador = v_util) then raise exception 'Este nome de utilizador já existe'; end if;
    v_login := v_util || '@alunos.plataforma-estudo.app';
  else
    raise exception 'Indique um email ou um nome de utilizador';
  end if;
  v_id := public._criar_utilizador(v_login, p_password, jsonb_build_object('nome', p_nome, 'papel', 'aluno'));
  insert into public.profiles (id, papel, nome, ano, utilizador, encarregado_id, termos_aceites_em)
  values (v_id, 'aluno', trim(p_nome), p_ano, v_util, auth.uid(), now());
  return v_id;
end $$;
revoke execute on function public.criar_educando(text, int, text, text, text) from public, anon;
grant execute on function public.criar_educando(text, int, text, text, text) to authenticated;

-- Encarregado altera o ano do educando
create or replace function public.alterar_ano_educando(p_aluno uuid, p_ano int)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_ano not between 1 and 12 then raise exception 'Ano escolar inválido'; end if;
  update public.profiles set ano = p_ano where id = p_aluno and papel = 'aluno'
    and (encarregado_id = auth.uid() or public.e_admin());
  if not found then raise exception 'Sem permissão'; end if;
end $$;
revoke execute on function public.alterar_ano_educando(uuid, int) from public, anon;
grant execute on function public.alterar_ano_educando(uuid, int) to authenticated;

-- Revisão (admin): ver exercícios completos
create or replace function public.exercicios_para_rever(p_estado text default 'pendente')
returns setof public.exercicios language plpgsql stable security definer set search_path = public as $$
begin
  if not public.e_admin() then raise exception 'Sem permissão'; end if;
  return query select * from public.exercicios where estado = p_estado order by criado_em;
end $$;
revoke execute on function public.exercicios_para_rever(text) from public, anon;
grant execute on function public.exercicios_para_rever(text) to authenticated;

-- Progresso por tema para um aluno (próprio, educando ou admin)
create or replace function public.progresso_aluno(p_aluno uuid)
returns table (tema_id uuid, disciplina_id text, ano int, titulo text, total int, certas int)
language plpgsql stable security definer set search_path = public as $$
begin
  if not (p_aluno = auth.uid() or public.e_admin()
          or exists (select 1 from public.profiles where id = p_aluno and encarregado_id = auth.uid())) then
    raise exception 'Sem permissão';
  end if;
  return query
    select t.id, t.disciplina_id, t.ano, t.titulo,
      (select count(*)::int from public.exercicios e where e.tema_id = t.id and e.estado = 'aprovado'),
      (select count(distinct r.exercicio_id)::int from public.respostas r join public.exercicios e on e.id = r.exercicio_id
         where r.aluno_id = p_aluno and r.certa and e.tema_id = t.id)
    from public.temas t
    where exists (select 1 from public.respostas r join public.exercicios e on e.id = r.exercicio_id
                  where r.aluno_id = p_aluno and e.tema_id = t.id)
    order by t.disciplina_id, t.ano, t.ordem;
end $$;
revoke execute on function public.progresso_aluno(uuid) from public, anon;
grant execute on function public.progresso_aluno(uuid) to authenticated;
;

-- Inserção de temas pelo administrador
grant insert on public.temas to authenticated;
create policy "admin insere temas" on public.temas for insert to authenticated with check (public.e_admin());
