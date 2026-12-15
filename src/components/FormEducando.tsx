"use client";
import { useActionState } from "react";
import { criarEducando } from "@/app/actions";
import { ANOS, nomeAno } from "@/lib/constantes";
import Aviso from "./Aviso";

export default function FormEducando() {
  const [estado, acao, pendente] = useActionState(criarEducando, undefined);
  return (
    <form action={acao} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="rotulo" htmlFor="nome">Nome do educando</label>
        <input className="campo" id="nome" name="nome" required />
      </div>
      <div>
        <label className="rotulo" htmlFor="ano">Ano de escolaridade</label>
        <select className="campo" id="ano" name="ano" defaultValue={1}>
          {ANOS.map((a) => <option key={a} value={a}>{nomeAno(a)}</option>)}
        </select>
      </div>
      <div>
        <label className="rotulo" htmlFor="utilizador">Nome de utilizador</label>
        <input className="campo" id="utilizador" name="utilizador" placeholder="ex.: ana.silva" pattern="[a-z0-9._\-]{3,30}" title="Letras minúsculas, números, ponto, hífen ou sublinhado" />
      </div>
      <div>
        <label className="rotulo" htmlFor="email">ou email do educando (opcional)</label>
        <input className="campo" id="email" name="email" type="email" />
      </div>
      <div>
        <label className="rotulo" htmlFor="password">Palavra-passe do educando</label>
        <input className="campo" id="password" name="password" type="text" minLength={8} required autoComplete="off" />
      </div>
      <div className="flex items-end">
        <button className="botao w-full" disabled={pendente}>{pendente ? "A criar..." : "Criar conta"}</button>
      </div>
      <div className="sm:col-span-2"><Aviso estado={estado} /></div>
    </form>
  );
}
