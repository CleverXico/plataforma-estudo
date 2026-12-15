import FormRegistar from "@/components/FormRegistar";

export default function Registar() {
  return (
    <div className="cartao mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-black">Criar conta</h1>
      <p className="text-sm text-slate-600">
        As contas de alunos são criadas pelo encarregado de educação, depois de entrar na plataforma.
      </p>
      <FormRegistar />
    </div>
  );
}
