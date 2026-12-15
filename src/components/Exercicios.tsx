"use client";
import { useState, useTransition } from "react";
import { responder } from "@/app/actions";

type Ex = { id: string; enunciado: string; opcoes: string[] };
type Resultado = { certa: boolean; correta: number; explicacao: string | null; pontos: number };

export default function Exercicios({ exercicios, podeResponder }: { exercicios: Ex[]; podeResponder: boolean }) {
  const [resultados, setResultados] = useState<Record<string, Resultado & { escolha: number }>>({});
  const [erro, setErro] = useState<string | null>(null);
  const [pendente, iniciar] = useTransition();
  const respondidos = Object.values(resultados);
  const certas = respondidos.filter((r) => r.certa).length;
  const pontos = respondidos.reduce((s, r) => s + r.pontos, 0);

  function escolher(ex: Ex, i: number) {
    if (!podeResponder || resultados[ex.id] || pendente) return;
    setErro(null);
    iniciar(async () => {
      const r = await responder(ex.id, i);
      if ("erro" in r) setErro(r.erro ?? "Erro");
      else setResultados((x) => ({ ...x, [ex.id]: { ...r, escolha: i } }));
    });
  }

  return (
    <div className="space-y-4">
      {!podeResponder && <p className="rounded-xl bg-slate-100 px-3 py-2 text-sm">Pré-visualização: apenas os alunos podem responder.</p>}
      {exercicios.map((ex, n) => {
        const r = resultados[ex.id];
        return (
          <div key={ex.id} className="cartao">
            <p className="mb-3 font-bold"><span className="mr-2 text-marca">{n + 1}.</span>{ex.enunciado}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {ex.opcoes.map((o, i) => {
                let cls = "border-slate-200 bg-white hover:border-marca hover:bg-indigo-50";
                if (r) {
                  if (i === r.correta) cls = "border-emerald-500 bg-emerald-50 text-emerald-800";
                  else if (i === r.escolha) cls = "border-red-400 bg-red-50 text-red-700";
                  else cls = "border-slate-200 bg-white opacity-60";
                }
                return (
                  <button key={i} type="button" disabled={!!r || !podeResponder || pendente} onClick={() => escolher(ex, i)}
                    className={`rounded-xl border-2 px-4 py-3 text-left font-semibold transition ${cls}`}>
                    <span className="mr-2 font-black">{String.fromCharCode(65 + i)})</span>{o}
                  </button>
                );
              })}
            </div>
            {r && (
              <div className={`mt-3 rounded-xl px-4 py-3 text-sm ${r.certa ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"}`}>
                <p className="font-extrabold">{r.certa ? `Certo!${r.pontos ? ` +${r.pontos} pontos` : ""}` : "Ainda não. Repara na explicação:"}</p>
                {r.explicacao && <p className="mt-1">{r.explicacao}</p>}
              </div>
            )}
          </div>
        );
      })}
      {erro && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700">{erro}</p>}
      {podeResponder && respondidos.length === exercicios.length && exercicios.length > 0 && (
        <div className="cartao border-amber-300 bg-amber-50 text-center">
          <p className="text-2xl font-black">{certas === exercicios.length ? "🏆 Excelente!" : "👍 Bom trabalho!"}</p>
          <p className="mt-1">Acertou {certas} de {exercicios.length}{pontos ? ` e ganhou ${pontos} pontos` : ""}.</p>
          <button className="botao mt-3" onClick={() => setResultados({})}>Tentar de novo</button>
        </div>
      )}
    </div>
  );
}
