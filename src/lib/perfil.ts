import { redirect } from "next/navigation";
import { criarClienteServidor } from "@/lib/supabase/server";

export type Papel = "aluno" | "professor" | "encarregado" | "admin";
export type Perfil = {
  id: string;
  papel: Papel;
  nome: string;
  ano: number | null;
  utilizador: string | null;
  encarregado_id: string | null;
  pontos: number;
};

export async function obterPerfil(): Promise<Perfil | null> {
  const supabase = await criarClienteServidor();
  const { data: claims } = await supabase.auth.getClaims();
  const id = claims?.claims?.sub;
  if (!id) return null;
  const { data } = await supabase
    .from("profiles")
    .select("id, papel, nome, ano, utilizador, encarregado_id, pontos")
    .eq("id", id)
    .maybeSingle();
  return (data as Perfil) ?? null;
}

export async function exigirPerfil(papeis?: Papel[]): Promise<Perfil> {
  const perfil = await obterPerfil();
  if (!perfil) redirect("/entrar");
  if (papeis && !papeis.includes(perfil.papel)) redirect("/painel");
  return perfil;
}

export const NOMES_PAPEL: Record<Papel, string> = {
  aluno: "Aluno",
  professor: "Professor",
  encarregado: "Encarregado de educação",
  admin: "Administrador",
};
