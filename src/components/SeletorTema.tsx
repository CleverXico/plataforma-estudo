import { disciplina, nomeAno } from "@/lib/constantes";

export type TemaOpcao = { id: string; disciplina_id: string; ano: number; titulo: string };

export default function SeletorTema({ temas, name = "tema" }: { temas: TemaOpcao[]; name?: string }) {
  const grupos = new Map<string, TemaOpcao[]>();
  temas.forEach((t) => {
    const k = `${disciplina(t.disciplina_id)?.nome} · ${nomeAno(t.ano)}`;
    grupos.set(k, [...(grupos.get(k) ?? []), t]);
  });
  return (
    <select className="campo" name={name} required defaultValue="">
      <option value="" disabled>Escolha o tema</option>
      {[...grupos.entries()].map(([g, lista]) => (
        <optgroup key={g} label={g}>
          {lista.map((t) => <option key={t.id} value={t.id}>{t.titulo}</option>)}
        </optgroup>
      ))}
    </select>
  );
}
