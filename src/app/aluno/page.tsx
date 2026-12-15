import Link from "next/link";
import { exigirPerfil } from "@/lib/perfil";
import { criarClienteServidor } from "@/lib/supabase/server";
import { DISCIPLINAS, nomeAno, cicloDoAno, nivelDosPontos } from "@/lib/constantes";
import Progresso from "@/components/Progresso";

export default async function PainelAluno() {
  const perfil = await exigirPerfil(["aluno"]);
  const supabase = await criarClienteServidor();
  const { data: progresso } = await supabase.rpc("progresso_aluno", { p_aluno: perfil.id });
  const { count: respondidas } = await supabase
    .from("respostas").select("id", { count: "exact", head: true }).eq("aluno_id", perfil.id);
  const { nivel, progresso: pn } = nivelDosPontos(perfil.pontos);
  const ano = perfil.ano ?? 1;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white">
        <p className="text-indigo-100">{nomeAno(ano)} · {cicloDoAno(ano)}</p>
        <h1 className="text-3xl font-black">Olá, {perfil.nome.split(" ")[0]}!</h1>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-white/15 p-4"><div className="text-sm">Pontos</div><div className="text-3xl font-black">⭐ {perfil.pontos}</div></div>
          <div className="rounded-2xl bg-white/15 p-4">
            <div className="text-sm">Nível {nivel}</div>
            <div className="mt-2 h-3 rounded-full bg-white/30"><div className="h-3 rounded-full bg-amber-400" style={{ width: `${pn}%` }} /></div>
            <div className="mt-1 text-xs">{100 - pn} pontos para o nível {nivel + 1}</div>
          </div>
          <div className="rounded-2xl bg-white/15 p-4"><div className="text-sm">Respostas dadas</div><div className="text-3xl font-black">{respondidas ?? 0}</div></div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {DISCIPLINAS.map((d) => (
          <Link key={d.id} href={`/estudar/${d.id}`} className="cartao flex items-center gap-4 transition hover:-translate-y-0.5 hover:shadow-md">
            <span className={`grid h-14 w-14 place-items-center rounded-2xl text-3xl ${d.cor}`}>{d.icone}</span>
            <div><div className="text-lg font-extrabold">{d.nome}</div><div className="text-sm text-slate-500">Temas do {nomeAno(ano)}</div></div>
          </Link>
        ))}
        <Link href="/tutor" className="cartao flex items-center gap-4 transition hover:-translate-y-0.5 hover:shadow-md">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500 text-3xl">🤖</span>
          <div><div className="text-lg font-extrabold">Tutor</div><div className="text-sm text-slate-500">Tirar dúvidas</div></div>
        </Link>
      </section>

      <section className="cartao">
        <h2 className="mb-3 text-xl font-extrabold">O meu progresso</h2>
        <Progresso linhas={progresso ?? []} />
      </section>
    </div>
  );
}
