import Link from "next/link";
import FormEntrar from "@/components/FormEntrar";

export default function Entrar() {
  return (
    <div className="cartao mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-black">Entrar</h1>
      <p className="text-sm text-slate-600">Os alunos entram com o email ou o nome de utilizador criado pelo encarregado de educação.</p>
      <FormEntrar />
      <p className="text-center text-sm text-slate-600">
        Ainda não tem conta? <Link className="font-bold text-marca underline" href="/registar">Criar conta</Link>
      </p>
    </div>
  );
}
