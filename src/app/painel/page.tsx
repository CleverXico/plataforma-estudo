import { redirect } from "next/navigation";
import { obterPerfil } from "@/lib/perfil";

export default async function Painel() {
  const perfil = await obterPerfil();
  if (!perfil) {
    return (
      <div className="cartao mx-auto max-w-lg text-center">
        <h1 className="text-xl font-extrabold">Conta sem perfil</h1>
        <p className="mt-2 text-slate-600">Esta conta não tem um perfil associado. Crie a conta através da página de registo.</p>
      </div>
    );
  }
  if (perfil.papel === "aluno") redirect("/aluno");
  if (perfil.papel === "encarregado") redirect("/encarregado");
  if (perfil.papel === "admin") redirect("/admin");
  redirect("/professor");
}
