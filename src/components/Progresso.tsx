import Link from "next/link";
import { disciplina, nomeAno } from "@/lib/constantes";

type Linha = { tema_id: string; disciplina_id: string; ano: number; titulo: string; total: number; certas: number };

export default function Progresso({ linhas, ligacoes = true }: { linhas: Linha[]; ligacoes?: boolean }) {
  if (!linhas.length) return <p className="text-slate-500">Ainda não há exercícios resolvidos.</p>;
  return (
    <ul className="space-y-3">
      {linhas.map((l) => {
        const pct = l.total ? Math.round((l.certas / l.total) * 100) : 0;
        const d = disciplina(l.disciplina_id);
        const titulo = (
          <span className="font-bold">{d?.icone} {l.titulo} <span className="text-sm font-normal text-slate-500">· {d?.nome}, {nomeAno(l.ano)}</span></span>
        );
        return (
          <li key={l.tema_id}>
            <div className="flex items-center justify-between gap-2 text-sm">
              {ligacoes ? <Link className="hover:underline" href={`/tema/${l.tema_id}`}>{titulo}</Link> : titulo}
              <span className="font-bold">{l.certas}/{l.total}</span>
            </div>
            <div className="mt-1 h-2.5 rounded-full bg-slate-100">
              <div className={`h-2.5 rounded-full ${pct === 100 ? "bg-emerald-500" : "bg-marca"}`} style={{ width: `${pct}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
