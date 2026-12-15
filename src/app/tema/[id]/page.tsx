import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { exigirPerfil } from "@/lib/perfil";
import { criarClienteServidor } from "@/lib/supabase/server";
import { disciplina, nomeAno } from "@/lib/constantes";
import Exercicios from "@/components/Exercicios";

export default async function Tema({ params }: PageProps<"/tema/[id]">) {
  const perfil = await exigirPerfil();
  const { id } = await params;
  const supabase = await criarClienteServidor();
  const { data: tema } = await supabase.from("temas").select("*").eq("id", id).maybeSingle();
  if (!tema) notFound();
  const { data: resumos } = await supabase
    .from("resumos").select("id, conteudo, origem").eq("tema_id", id).eq("estado", "aprovado").order("criado_em");
  const { data: exercicios } = await supabase
    .from("exercicios").select("id, enunciado, opcoes").eq("tema_id", id).eq("estado", "aprovado").order("criado_em");
  const d = disciplina(tema.disciplina_id);

  return (
    <div className="space-y-6">
      <Link href={`/estudar/${tema.disciplina_id}?ano=${tema.ano}`} className="text-sm font-bold text-marca hover:underline">
        ← {d?.nome} · {nomeAno(tema.ano)}
      </Link>
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-slate-500">{tema.dominio}</p>
        <h1 className="text-3xl font-black">{tema.titulo}</h1>
      </div>
      {resumos?.map((r) => (
        <article key={r.id} className="cartao prosa">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{r.conteudo}</ReactMarkdown>
          <p className="mt-4 text-xs text-slate-400">{r.origem === "ia" ? "Resumo gerado com apoio de IA e revisto." : "Resumo enviado por um professor."}</p>
        </article>
      ))}
      {exercicios && exercicios.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-2xl font-black">Exercícios</h2>
          <Exercicios exercicios={exercicios as { id: string; enunciado: string; opcoes: string[] }[]} podeResponder={perfil.papel === "aluno"} />
        </section>
      )}
      {perfil.papel === "aluno" && (
        <Link href={`/tutor?tema=${encodeURIComponent(tema.titulo)}`} className="cartao flex items-center gap-3 hover:shadow-md">
          <span className="text-3xl">🤖</span>
          <span><span className="font-extrabold">Ficou com dúvidas?</span> Pergunte ao tutor sobre «{tema.titulo}».</span>
        </Link>
      )}
    </div>
  );
}
