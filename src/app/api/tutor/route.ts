import { modeloTutor } from "@/lib/ia";
import { streamText, convertToModelMessages, createUIMessageStreamResponse, toUIMessageStream, type UIMessage } from "ai";
import { obterPerfil } from "@/lib/perfil";
import { cicloDoAno } from "@/lib/constantes";

export const maxDuration = 60;

export async function POST(req: Request) {
  const perfil = await obterPerfil();
  if (!perfil) return new Response("Sessão inválida", { status: 401 });
  const { messages }: { messages: UIMessage[] } = await req.json();
  const recentes = messages.slice(-20);
  const ano = perfil.ano;

  const nivel = ano
    ? `O aluno frequenta o ${ano}.º ano (${cicloDoAno(ano)}). Adapta o vocabulário, a extensão e os exemplos a esta idade${ano <= 4 ? ": frases curtas, palavras simples, exemplos do dia a dia, tom caloroso" : ano <= 9 ? ": linguagem clara, exemplos concretos" : ": rigor e terminologia própria do secundário, a pensar nos exames nacionais"}.`
    : "O utilizador é um adulto (encarregado de educação ou professor) que quer apoiar o estudo.";

  const result = streamText({
    model: modeloTutor(),
    system: `És o tutor da Estudar+, uma plataforma de estudo para alunos portugueses do 1.º ao 12.º ano.
Responde SEMPRE em português de Portugal (nunca em português do Brasil): usa "tu" com os alunos, "ecrã", "facto", "equipa", "fixe" só se adequado, e evita o gerúndio (prefere "estou a fazer" a "estou fazendo").
${nivel}
Segue as Aprendizagens Essenciais do currículo português e a terminologia do Dicionário Terminológico.
Regras:
- Ajuda o aluno a pensar: explica passo a passo e faz uma pergunta de verificação no fim, em vez de apenas dar a resposta final de um trabalho de casa.
- Sê rigoroso. Se não tiveres certeza, di-lo.
- Respostas curtas e bem organizadas (usa listas e negrito com moderação). Usa notação matemática simples em texto (ex.: x², √, ½).
- Concentra-te em Português e Matemática e no estudo em geral. Se o pedido não tiver relação com o estudo ou for impróprio para menores, recusa com delicadeza e volta ao estudo.
- Nunca peças dados pessoais (morada, telefone, escola, fotografias).`,
    messages: await convertToModelMessages(recentes),
    maxOutputTokens: 1200,
    onError: ({ error }) => console.error("Erro no tutor:", error),
  });

  return createUIMessageStreamResponse({ stream: toUIMessageStream({ stream: result.stream }) });
}
