import Link from "next/link";
import { notFound } from "next/navigation";
import { exigirPerfil } from "@/lib/perfil";
import { criarClienteServidor } from "@/lib/supabase/server";
import { nomeAno } from "@/lib/constantes";
import Progresso from "@/components/Progresso";

export default async function DetalheEducando({ params }: PageProps<"/encarregado/[id]">) {
  await exigirPerfil(["encarregado", "admin"]);
  const { id } = await params;
  const supabase = await criarClienteServidor();
  const { data: aluno } = await supabase.from("profiles").select("id, nome, ano, pontos").eq("id", id).eq("papel", "aluno").maybeSingle();
  if (!aluno) notFound();
  const { data: progresso } = await supabase.rpc("progresso_aluno", { p_aluno: id });
  const { data: ultimas } = await supabase
    .from("respostas").select("id, certa, criado_em, exercicios(enunciado)").eq("aluno_id", id)
    .order("criado_em", { ascending: false }).limit(10);

  return (
    <div className="space-y-6">
      <Link href="/encarregado" className="text-sm font-bold text-marca hover:underline">← Educandos</Link>
      <h1 className="text-3xl font-black">{aluno.nome} <span className="text-lg font-bold text-slate-500">· {aluno.ano ? nomeAno(aluno.ano) : ""} · ⭐ {aluno.pontos}</span></h1>
      <section className="cartao">
        <h2 className="mb-3 text-xl font-extrabold">Progresso por tema</h2>
        <Progresso linhas={progresso ?? []} />
      </section>
      <section className="cartao">
        <h2 className="mb-3 text-xl font-extrabold">Últimas respostas</h2>
        {ultimas?.length ? (
          <ul className="divide-y divide-slate-100">
            {ultimas.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                <span>{r.certa ? "✅" : "❌"} {(r.exercicios as unknown as { enunciado: string } | null)?.enunciado}</span>
                <span className="shrink-0 text-slate-500">{new Date(r.criado_em).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short" })}</span>
              </li>
            ))}
          </ul>
        ) : <p className="text-slate-500">Sem atividade.</p>}
      </section>
    </div>
  );
}
