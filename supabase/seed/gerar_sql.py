import json, sys, importlib.util
spec = importlib.util.spec_from_file_location("c", sys.argv[1]); c = importlib.util.module_from_spec(spec); spec.loader.exec_module(c)
def q(s): return "'" + s.replace("'", "''") + "'"
out = []
ordem = {}
for d, a, dom, tit, res, ex in c.T:
    k = (d, a); ordem[k] = ordem.get(k, 0) + 1
    out.append(f"insert into public.temas (disciplina_id, ano, dominio, titulo, ordem) values ({q(d)},{a},{q(dom)},{q(tit)},{ordem[k]}) on conflict do nothing;")
    sel = f"(select id from public.temas where disciplina_id={q(d)} and ano={a} and titulo={q(tit)})"
    if res:
        out.append(f"insert into public.resumos (tema_id, conteudo, origem, estado) values ({sel},{q(res)},'ia','aprovado');")
    for en, ops, cor, expl in ex:
        out.append(f"insert into public.exercicios (tema_id, enunciado, opcoes, correta, explicacao, origem, estado) values ({sel},{q(en)},{q(json.dumps(ops, ensure_ascii=False))}::jsonb,{cor},{q(expl)},'ia','aprovado');")
print("\n".join(out))
