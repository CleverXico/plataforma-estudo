import Link from "next/link";
import { exigirPerfil } from "@/lib/perfil";
import { criarClienteServidor } from "@/lib/supabase/server";
import { ANOS, nomeAno, nivelDosPontos } from "@/lib/constantes";
import FormEducando from "@/components/FormEducando";
import { alterarAnoEducando } from "@/app/actions";

export default async function PainelEncarregado() {
  const perfil = await exigirPerfil(["encarregado", "admin"]);
  const supabase = await criarClienteServidor();
  const { data: educandos } = await supabase
    .from("profiles").select("id, nome, ano, utilizador, pontos").eq("encarregado_id", perfil.id).order("nome");
  const ids = (educandos ?? []).map((e) => e.id);
  const { data: respostas } = ids.length
    ? await supabase.from("respostas").select("aluno_id, certa, criado_em").in("aluno_id", ids)
    : { data: [] };

  const estat = new Map<string, { total: number; certas: number; ultima?: string }>();
  (respostas ?? []).forEach((r) => {
    const e = estat.get(r.aluno_id) ?? { total: 0, certas: 0 };
    e.total++;
    if (r.certa) e.certas++;
    if (!e.ultima || r.criado_em > e.ultima) e.ultima = r.criado_em;
    estat.set(r.aluno_id, e);
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Olá, {perfil.nome.split(" ")[0]}</h1>
        <p className="text-slate-600">Acompanhe o estudo dos seus educandos e crie as respetivas contas.</p>
      </div>
      <section className="grid gap-4 md:grid-cols-2">
        {(educandos ?? []).map((e) => {
          const s = estat.get(e.id);
          const taxa = s?.total ? Math.round((s.certas / s.total) * 100) : null;
          return (
            <div key={e.id} className="cartao space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl font-extrabold">{e.nome}</h2>
                  <p className="text-sm text-slate-500">{e.ano ? nomeAno(e.ano) : ""}{e.utilizador ? ` · utilizador: ${e.utilizador}` : ""}</p>
                </div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">⭐ {e.pontos} · nível {nivelDosPontos(e.pontos).nivel}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div className="rounded-xl bg-slate-50 p-2"><div className="text-xl font-black">{s?.total ?? 0}</div>respostas</div>
                <div className="rounded-xl bg-slate-50 p-2"><div className="text-xl font-black">{taxa === null ? "—" : `${taxa}%`}</div>acertos</div>
                <div className="rounded-xl bg-slate-50 p-2"><div className="text-sm font-black">{s?.ultima ? new Date(s.ultima).toLocaleDateString("pt-PT") : "—"}</div>última atividade</div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link href={`/encarregado/${e.id}`} className="botao-secundario">Ver progresso detalhado</Link>
                <form action={alterarAnoEducando} className="flex items-center gap-2 text-sm">
                  <input type="hidden" name="aluno" value={e.id} />
                  <select name="ano" defaultValue={e.ano ?? 1} className="campo !w-auto !py-1.5">
                    {ANOS.map((a) => <option key={a} value={a}>{nomeAno(a)}</option>)}
                  </select>
                  <button className="botao-secundario !py-1.5">Alterar ano</button>
                </form>
              </div>
            </div>
          );
        })}
        {!educandos?.length && (
          <div className="cartao text-slate-600 md:col-span-2">Ainda não criou contas de educandos. Use o formulário abaixo.</div>
        )}
      </section>
      <section className="cartao">
        <h2 className="mb-1 text-xl font-extrabold">Criar conta de educando</h2>
        <p className="mb-4 text-sm text-slate-600">Indique um email do educando ou crie um nome de utilizador. O educando entra com esses dados e a palavra-passe que definir.</p>
        <FormEducando />
      </section>
    </div>
  );
}
