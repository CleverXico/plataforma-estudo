import Link from "next/link";
import { notFound } from "next/navigation";
import { exigirPerfil } from "@/lib/perfil";
import { criarClienteServidor } from "@/lib/supabase/server";
import { ANOS, disciplina, nomeAno, DISCIPLINAS } from "@/lib/constantes";

export default async function Estudar({ params, searchParams }: PageProps<"/estudar/[disciplina]">) {
  const perfil = await exigirPerfil();
  const { disciplina: id } = await params;
  const sp = await searchParams;
  const d = disciplina(id);
  if (!d) notFound();
  const ano = Number(sp.ano) || perfil.ano || 1;

  const supabase = await criarClienteServidor();
  const { data: temas } = await supabase
    .from("temas").select("id, dominio, titulo, ordem").eq("disciplina_id", id).eq("ano", ano).order("ordem");
  const ids = (temas ?? []).map((t) => t.id);
  const { data: ex } = ids.length
    ? await supabase.from("exercicios").select("tema_id").in("tema_id", ids).eq("estado", "aprovado")
    : { data: [] };
  const { data: rs } = ids.length
    ? await supabase.from("resumos").select("tema_id").in("tema_id", ids).eq("estado", "aprovado")
    : { data: [] };
  const nEx = new Map<string, number>();
  (ex ?? []).forEach((e) => nEx.set(e.tema_id, (nEx.get(e.tema_id) ?? 0) + 1));
  const comResumo = new Set((rs ?? []).map((r) => r.tema_id));

  const dominios = new Map<string, typeof temas>();
  (temas ?? []).forEach((t) => dominios.set(t.dominio, [...(dominios.get(t.dominio) ?? []), t]));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="flex items-center gap-3 text-3xl font-black">
          <span className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${d.cor}`}>{d.icone}</span>
          {d.nome} · {nomeAno(ano)}
        </h1>
        <div className="flex gap-2">
          {DISCIPLINAS.filter((x) => x.id !== id).map((x) => (
            <Link key={x.id} className="botao-secundario" href={`/estudar/${x.id}?ano=${ano}`}>{x.icone} {x.nome}</Link>
          ))}
        </div>
      </div>
      <nav className="flex flex-wrap gap-1.5" aria-label="Ano escolar">
        {ANOS.map((a) => (
          <Link key={a} href={`/estudar/${id}?ano=${a}`}
            className={`rounded-full px-3 py-1 text-sm font-bold ${a === ano ? "bg-marca text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"}`}>
            {a}.º
          </Link>
        ))}
      </nav>
      {[...dominios.entries()].map(([dom, lista]) => (
        <section key={dom}>
          <h2 className="mb-2 text-sm font-extrabold uppercase tracking-wide text-slate-500">{dom}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {(lista ?? []).map((t) => {
              const n = nEx.get(t.id) ?? 0;
              const disponivel = n > 0 || comResumo.has(t.id);
              return disponivel ? (
                <Link key={t.id} href={`/tema/${t.id}`} className="cartao transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="font-extrabold">{t.titulo}</div>
                  <div className="mt-1 text-sm text-slate-500">{comResumo.has(t.id) ? "Resumo · " : ""}{n} exercícios</div>
                </Link>
              ) : (
                <div key={t.id} className="cartao opacity-60">
                  <div className="font-extrabold">{t.titulo}</div>
                  <div className="mt-1 text-sm text-slate-500">Em preparação</div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
      {!temas?.length && <p className="text-slate-500">Ainda não há temas para este ano.</p>}
    </div>
  );
}
