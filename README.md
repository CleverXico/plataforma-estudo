# Estudar+ — Plataforma de estudo (1.º ao 12.º ano)

Plataforma gratuita de apoio ao estudo de Português e Matemática, alinhada com as Aprendizagens Essenciais.

## Stack
- **Next.js 16** (App Router) no **Vercel**
- **Supabase**: autenticação, Postgres com Row Level Security
- **Vercel AI Gateway** + AI SDK 7: tutor (Claude Sonnet 5.5) e geração de conteúdos (Claude Opus 5.5)

## Perfis
| Perfil | O que faz |
|---|---|
| Encarregado de educação | Cria a sua conta, aceita os termos e cria as contas dos educandos (email ou nome de utilizador). Acompanha o progresso. |
| Aluno | Estuda resumos, resolve exercícios (pontos e níveis) e usa o tutor de IA. |
| Professor | Submete exercícios e resumos, que ficam pendentes. |
| Administrador | Aprova ou rejeita conteúdos e gera conteúdos com IA. Atribuído por SQL: `update profiles set papel='admin' where id = '...'`. |

Os alunos com nome de utilizador entram com esse nome; internamente o email é `utilizador@alunos.plataforma-estudo.app` (nunca recebe mensagens).

## Base de dados
- Esquema e regras de acesso: `supabase/migrations/`
- Conteúdos iniciais: `supabase/seed/conteudos.py`
- A resposta correta dos exercícios não é legível pelos alunos: a correção é feita pela função `responder()`.

## Variáveis de ambiente
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```
Tutor e geração de conteúdos: se `OPENAI_API_KEY` estiver definida, usa a OpenAI (gpt-5.4-mini / gpt-5.4); caso contrário, o AI Gateway do Vercel (Claude), que autentica por OIDC.

## Desenvolvimento
```
npm install
npm run dev
```
