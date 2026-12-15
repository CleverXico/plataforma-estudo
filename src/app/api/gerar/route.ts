import { modeloConteudos } from "@/lib/ia";
import { generateText, Output } from "ai";
import { z } from "zod";
import { obterPerfil } from "@/lib/perfil";
import { criarClienteServidor } from "@/lib/supabase/server";
import { cicloDoAno, disciplina } from "@/lib/constantes";

export const maxDuration = 300;

const esquema = z.object({
  resumo: z.string().describe("Resumo do tema em Markdown, começando por um título ## e com 150 a 300 palavras"),
  exercicios: z.array(z.object({
    enunciado: z.string(),
    opcoes: z.array(z.string()).min(3).max(4),
    correta: z.number().int().min(0).max(3).describe("Índice (a partir de 0) da opção correta"),
    explicacao: z.string().describe("Explicação curta da resposta correta"),
  })).min(4).max(6),
});

export async function POST(req: Request) {
  const perfil = await obterPerfil();
  if (perfil?.papel !== "admin") return Response.json({ erro: "Sem permissão" }, { status: 403 });
  const { temaId } = await req.json();
  const supabase = await criarClienteServidor();
  const { data: tema } = await supabase.from("temas").select("*").eq("id", temaId).maybeSingle();
  if (!tema) return Response.json({ erro: "Tema não encontrado" }, { status: 404 });

  try {
    const { output } = await generateText({
      model: modeloConteudos(),
      output: Output.object({ schema: esquema }),
      system: "És um professor português experiente que escreve materiais de estudo rigorosos, alinhados com as Aprendizagens Essenciais da Direção-Geral da Educação. Escreves sempre em português de Portugal (nunca do Brasil), sem gerúndio, e com linguagem adequada à idade do aluno.",
      prompt: `Cria materiais de estudo para:
- Disciplina: ${disciplina(tema.disciplina_id)?.nome}
- Ano: ${tema.ano}.º ano (${cicloDoAno(tema.ano)})
- Domínio: ${tema.dominio}
- Tema: ${tema.titulo}

Produz um resumo claro (com exemplos) e 5 exercícios de escolha múltipla com uma única resposta correta, de dificuldade progressiva, sem ambiguidades. Varia a posição da resposta correta.`,
    });
    if (!output) throw new Error("Sem resultado");
    const exs = output.exercicios.filter((e) => e.correta < e.opcoes.length);
    await supabase.from("resumos").insert({ tema_id: tema.id, conteudo: output.resumo, origem: "ia", estado: "pendente" });
    if (exs.length) {
      await supabase.from("exercicios").insert(exs.map((e) => ({ ...e, tema_id: tema.id, origem: "ia", estado: "pendente" })));
    }
    return Response.json({ ok: true, exercicios: exs.length });
  } catch (e) {
    console.error(e);
    return Response.json({ erro: "Não foi possível gerar conteúdos. Verifique o AI Gateway." }, { status: 500 });
  }
}
