"use client";
import { useActionState } from "react";
import { registar } from "@/app/actions";
import Aviso from "./Aviso";

export default function FormRegistar() {
  const [estado, acao, pendente] = useActionState(registar, undefined);
  return (
    <form action={acao} className="space-y-4">
      <fieldset>
        <legend className="rotulo">Perfil</legend>
        <div className="grid grid-cols-2 gap-2">
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 p-3 has-[:checked]:border-marca has-[:checked]:bg-indigo-50">
            <input type="radio" name="papel" value="encarregado" defaultChecked /> Encarregado de educação
          </label>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 p-3 has-[:checked]:border-marca has-[:checked]:bg-indigo-50">
            <input type="radio" name="papel" value="professor" /> Professor
          </label>
        </div>
      </fieldset>
      <div>
        <label className="rotulo" htmlFor="nome">Nome</label>
        <input className="campo" id="nome" name="nome" required />
      </div>
      <div>
        <label className="rotulo" htmlFor="email">Email</label>
        <input className="campo" id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="rotulo" htmlFor="password">Palavra-passe</label>
          <input className="campo" id="password" name="password" type="password" minLength={8} autoComplete="new-password" required />
        </div>
        <div>
          <label className="rotulo" htmlFor="confirmar">Confirmar palavra-passe</label>
          <input className="campo" id="confirmar" name="confirmar" type="password" minLength={8} autoComplete="new-password" required />
        </div>
      </div>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="termos" className="mt-1" required />
        <span>
          Li e aceito os <a href="/termos" target="_blank" className="font-bold text-marca underline">termos e a política de privacidade</a>.
          Enquanto encarregado de educação, autorizo o tratamento dos dados dos educandos cujas contas eu criar.
        </span>
      </label>
      <Aviso estado={estado} />
      <button className="botao w-full" disabled={pendente}>{pendente ? "A criar conta..." : "Criar conta"}</button>
    </form>
  );
}
