import { exigirPerfil } from "@/lib/perfil";
import { nomeAno } from "@/lib/constantes";
import Tutor from "@/components/Tutor";

export default async function PaginaTutor({ searchParams }: PageProps<"/tutor">) {
  const perfil = await exigirPerfil();
  const sp = await searchParams;
  const tema = typeof sp.tema === "string" ? sp.tema : "";
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-black">🤖 Tutor</h1>
        <p className="text-slate-600">
          Faça perguntas sobre Português ou Matemática{perfil.ano ? ` do ${nomeAno(perfil.ano)}` : ""}. O tutor explica passo a passo e ajuda a pensar, em vez de dar só a resposta.
        </p>
      </div>
      <Tutor sugestao={tema ? `Podes explicar-me «${tema}»?` : ""} />
    </div>
  );
}
