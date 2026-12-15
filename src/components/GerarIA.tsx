"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function GerarIA({ seletor }: { seletor: React.ReactNode }) {
  const [estado, setEstado] = useState<string | null>(null);
  const [pendente, setPendente] = useState(false);
  const router = useRouter();
  return (
    <form
      className="flex flex-col gap-3 sm:flex-row sm:items-end"
      onSubmit={async (e) => {
        e.preventDefault();
        const temaId = new FormData(e.currentTarget).get("tema");
        setPendente(true);
        setEstado("A gerar conteúdos (pode demorar até um minuto)...");
        const r = await fetch("/api/gerar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ temaId }) });
        const j = await r.json().catch(() => ({}));
        setPendente(false);
        setEstado(r.ok ? `Gerado: 1 resumo e ${j.exercicios} exercícios, pendentes de revisão abaixo.` : j.erro ?? "Erro");
        router.refresh();
      }}
    >
      <div className="flex-1"><label className="rotulo">Tema</label>{seletor}</div>
      <button className="botao" disabled={pendente}>✨ Gerar com IA</button>
      {estado && <p className="text-sm font-bold text-slate-600 sm:basis-full">{estado}</p>}
    </form>
  );
}
