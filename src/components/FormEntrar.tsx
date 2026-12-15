"use client";
import { useActionState } from "react";
import { entrar } from "@/app/actions";
import Aviso from "./Aviso";

export default function FormEntrar() {
  const [estado, acao, pendente] = useActionState(entrar, undefined);
  return (
    <form action={acao} className="space-y-4">
      <div>
        <label className="rotulo" htmlFor="login">Email ou nome de utilizador</label>
        <input className="campo" id="login" name="login" autoComplete="username" required />
      </div>
      <div>
        <label className="rotulo" htmlFor="password">Palavra-passe</label>
        <input className="campo" id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <Aviso estado={estado} />
      <button className="botao w-full" disabled={pendente}>{pendente ? "A entrar..." : "Entrar"}</button>
    </form>
  );
}
