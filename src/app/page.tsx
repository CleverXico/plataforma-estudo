import Link from "next/link";
import { redirect } from "next/navigation";
import { obterPerfil } from "@/lib/perfil";

export default async function Inicio() {
  if (await obterPerfil()) redirect("/painel");
  return (
    <div className="space-y-10">
      <section className="grid items-center gap-8 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 p-8 text-white md:grid-cols-2 md:p-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-black leading-tight md:text-5xl">Estudar com método, do 1.º ao 12.º ano.</h1>
          <p className="text-lg text-indigo-100">
            Resumos claros, exercícios com correção imediata e um tutor de inteligência artificial que explica ao
            nível de cada aluno. Português e Matemática, de acordo com as Aprendizagens Essenciais.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/registar" className="rounded-xl bg-white px-5 py-3 font-extrabold text-indigo-700 hover:bg-indigo-50">Criar conta gratuita</Link>
            <Link href="/entrar" className="rounded-xl border border-white/50 px-5 py-3 font-extrabold hover:bg-white/10">Entrar</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 text-slate-800">
          {[
            ["📖", "Resumos", "A matéria essencial de cada tema."],
            ["✅", "Exercícios", "Correção automática e explicação."],
            ["🤖", "Tutor IA", "Tira dúvidas a qualquer hora."],
            ["⭐", "Pontos", "Acompanhe o progresso."],
          ].map(([i, t, d]) => (
            <div key={t} className="rounded-2xl bg-white p-4 shadow">
              <div className="text-3xl">{i}</div>
              <div className="mt-1 font-extrabold">{t}</div>
              <div className="text-sm text-slate-600">{d}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        <div className="cartao">
          <h2 className="text-lg font-extrabold">Encarregados de educação</h2>
          <p className="mt-1 text-slate-600">Criam a sua conta e as contas dos educandos, e acompanham o progresso de cada um.</p>
        </div>
        <div className="cartao">
          <h2 className="text-lg font-extrabold">Alunos</h2>
          <p className="mt-1 text-slate-600">Entram com o email ou o nome de utilizador criado pelo encarregado e estudam ao seu ritmo.</p>
        </div>
        <div className="cartao">
          <h2 className="text-lg font-extrabold">Professores</h2>
          <p className="mt-1 text-slate-600">Propõem exercícios e resumos, publicados depois de revistos.</p>
        </div>
      </section>
    </div>
  );
}
