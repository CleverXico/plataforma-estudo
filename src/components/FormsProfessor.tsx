"use client";
import { useActionState } from "react";
import { submeterExercicio, submeterResumo } from "@/app/actions";
import Aviso from "./Aviso";

export function FormExercicio({ seletor }: { seletor: React.ReactNode }) {
  const [estado, acao, pendente] = useActionState(submeterExercicio, undefined);
  return (
    <form action={acao} className="space-y-3">
      <div><label className="rotulo">Tema</label>{seletor}</div>
      <div><label className="rotulo" htmlFor="enunciado">Enunciado</label><textarea className="campo" id="enunciado" name="enunciado" rows={3} required /></div>
      <div className="grid gap-2 sm:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <input type="radio" name="correta" value={i - 1} required aria-label={`Opção ${String.fromCharCode(64 + i)} correta`} />
            <input className="campo" name={`opcao${i}`} placeholder={`Opção ${String.fromCharCode(64 + i)}${i > 2 ? " (opcional)" : ""}`} required={i <= 2} />
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500">Marque a opção correta no círculo à esquerda.</p>
      <div><label className="rotulo" htmlFor="explicacao">Explicação da resposta</label><textarea className="campo" id="explicacao" name="explicacao" rows={2} /></div>
      <Aviso estado={estado} />
      <button className="botao" disabled={pendente}>{pendente ? "A enviar..." : "Enviar exercício"}</button>
    </form>
  );
}

export function FormResumo({ seletor }: { seletor: React.ReactNode }) {
  const [estado, acao, pendente] = useActionState(submeterResumo, undefined);
  return (
    <form action={acao} className="space-y-3">
      <div><label className="rotulo">Tema</label>{seletor}</div>
      <div>
        <label className="rotulo" htmlFor="conteudo">Resumo</label>
        <textarea className="campo font-mono text-sm" id="conteudo" name="conteudo" rows={10} required placeholder={"## Título\n\nTexto do resumo. Pode usar **negrito** e listas:\n- ponto 1\n- ponto 2"} />
        <p className="mt-1 text-xs text-slate-500">Aceita formatação Markdown: ## título, **negrito**, listas com «-».</p>
      </div>
      <Aviso estado={estado} />
      <button className="botao" disabled={pendente}>{pendente ? "A enviar..." : "Enviar resumo"}</button>
    </form>
  );
}
