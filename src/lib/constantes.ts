export const DISCIPLINAS = [
  { id: "portugues", nome: "Português", cor: "bg-rose-500", corClara: "bg-rose-50 text-rose-700 border-rose-200", icone: "📖" },
  { id: "matematica", nome: "Matemática", cor: "bg-sky-500", corClara: "bg-sky-50 text-sky-700 border-sky-200", icone: "📐" },
] as const;

export const ANOS = Array.from({ length: 12 }, (_, i) => i + 1);

export function nomeAno(ano: number) {
  return `${ano}.º ano`;
}

export function cicloDoAno(ano: number) {
  if (ano <= 4) return "1.º ciclo";
  if (ano <= 6) return "2.º ciclo";
  if (ano <= 9) return "3.º ciclo";
  return "Ensino secundário";
}

export function disciplina(id: string) {
  return DISCIPLINAS.find((d) => d.id === id);
}

export const SUFIXO_ALUNO = "@alunos.plataforma-estudo.app";

export function nivelDosPontos(pontos: number) {
  const nivel = Math.floor(pontos / 100) + 1;
  const progresso = pontos % 100;
  return { nivel, progresso };
}
