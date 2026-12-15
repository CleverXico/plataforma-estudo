"use client";
import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import { DefaultChatTransport } from "ai";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Tutor({ sugestao }: { sugestao: string }) {
  const [input, setInput] = useState(sugestao);
  const { messages, sendMessage, status, error } = useChat({ transport: new DefaultChatTransport({ api: "/api/tutor" }) });
  const ocupado = status === "submitted" || status === "streaming";

  return (
    <div className="cartao flex min-h-[60vh] flex-col">
      <div className="flex-1 space-y-4 overflow-y-auto pb-4">
        {messages.length === 0 && (
          <div className="grid gap-2 text-sm sm:grid-cols-3">
            {["Como se calcula a área de um triângulo?", "Qual é a diferença entre sujeito e predicado?", "Explica-me as frações equivalentes."].map((s) => (
              <button key={s} className="rounded-xl border border-slate-200 p-3 text-left hover:bg-slate-50" onClick={() => setInput(s)}>{s}</button>
            ))}
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex"}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${m.role === "user" ? "bg-marca text-white" : "prosa bg-slate-100"}`}>
              {m.parts.map((p, i) =>
                p.type === "text" ? (
                  m.role === "user" ? <p key={i} className="whitespace-pre-wrap">{p.text}</p> : <ReactMarkdown key={i} remarkPlugins={[remarkGfm]}>{p.text}</ReactMarkdown>
                ) : null
              )}
            </div>
          </div>
        ))}
        {status === "submitted" && <p className="text-sm text-slate-500">O tutor está a pensar...</p>}
        {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700">Não foi possível obter resposta. Tente novamente dentro de momentos.</p>}
      </div>
      <form
        className="flex gap-2 border-t border-slate-200 pt-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim() || ocupado) return;
          sendMessage({ text: input });
          setInput("");
        }}
      >
        <input className="campo" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Escreva a sua dúvida..." maxLength={1000} />
        <button className="botao" disabled={ocupado || !input.trim()}>Enviar</button>
      </form>
    </div>
  );
}
