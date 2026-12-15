"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { criarClienteServidor } from "@/lib/supabase/server";
import { exigirPerfil } from "@/lib/perfil";
import { SUFIXO_ALUNO } from "@/lib/constantes";

export type Estado = { erro?: string; ok?: string } | undefined;

function texto(fd: FormData, k: string) {
  return String(fd.get(k) ?? "").trim();
}

function mensagemErro(msg?: string) {
  if (!msg) return "Ocorreu um erro. Tente novamente.";
  if (msg.includes("Invalid login credentials")) return "Email, utilizador ou palavra-passe incorretos.";
  return msg;
}

export async function entrar(_: Estado, fd: FormData): Promise<Estado> {
  let login = texto(fd, "login").toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (!login || !password) return { erro: "Preencha todos os campos." };
  if (!login.includes("@")) login = login + SUFIXO_ALUNO;
  const supabase = await criarClienteServidor();
  const { error } = await supabase.auth.signInWithPassword({ email: login, password });
  if (error) return { erro: mensagemErro(error.message) };
  redirect("/painel");
}

export async function registar(_: Estado, fd: FormData): Promise<Estado> {
  const email = texto(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  const confirmar = String(fd.get("confirmar") ?? "");
  const nome = texto(fd, "nome");
  const papel = texto(fd, "papel");
  const termos = fd.get("termos") === "on";
  if (password !== confirmar) return { erro: "As palavras-passe não coincidem." };
  const supabase = await criarClienteServidor();
  const { error } = await supabase.rpc("registar_conta", {
    p_email: email,
    p_password: password,
    p_nome: nome,
    p_papel: papel,
    p_aceita_termos: termos,
  });
  if (error) return { erro: mensagemErro(error.message) };
  const { error: e2 } = await supabase.auth.signInWithPassword({ email, password });
  if (e2) return { erro: mensagemErro(e2.message) };
  redirect("/painel");
}

export async function sair() {
  const supabase = await criarClienteServidor();
  await supabase.auth.signOut();
  redirect("/");
}

export async function criarEducando(_: Estado, fd: FormData): Promise<Estado> {
  await exigirPerfil(["encarregado", "admin"]);
  const password = String(fd.get("password") ?? "");
  const supabase = await criarClienteServidor();
  const { error } = await supabase.rpc("criar_educando", {
    p_nome: texto(fd, "nome"),
    p_ano: Number(fd.get("ano")),
    p_utilizador: texto(fd, "utilizador"),
    p_email: texto(fd, "email"),
    p_password: password,
  });
  if (error) return { erro: mensagemErro(error.message) };
  revalidatePath("/encarregado");
  const util = texto(fd, "utilizador");
  const login = texto(fd, "email") || util;
  return { ok: `Conta criada. O educando entra com «${login}» e a palavra-passe definida.` };
}

export async function alterarAnoEducando(fd: FormData) {
  await exigirPerfil(["encarregado", "admin"]);
  const supabase = await criarClienteServidor();
  await supabase.rpc("alterar_ano_educando", { p_aluno: texto(fd, "aluno"), p_ano: Number(fd.get("ano")) });
  revalidatePath("/encarregado");
}

export async function responder(exercicioId: string, escolha: number) {
  const supabase = await criarClienteServidor();
  const { data, error } = await supabase.rpc("responder", { p_exercicio: exercicioId, p_escolha: escolha });
  if (error) return { erro: mensagemErro(error.message) } as const;
  return data as { certa: boolean; correta: number; explicacao: string | null; pontos: number };
}

export async function submeterExercicio(_: Estado, fd: FormData): Promise<Estado> {
  const perfil = await exigirPerfil(["professor", "admin"]);
  const opcoes = [1, 2, 3, 4].map((i) => texto(fd, `opcao${i}`)).filter(Boolean);
  const correta = Number(fd.get("correta"));
  if (!texto(fd, "tema")) return { erro: "Escolha o tema." };
  if (texto(fd, "enunciado").length < 5) return { erro: "Escreva o enunciado." };
  if (opcoes.length < 2) return { erro: "Indique pelo menos duas opções." };
  if (!(correta >= 0 && correta < opcoes.length)) return { erro: "Indique uma opção correta válida." };
  const supabase = await criarClienteServidor();
  const { error } = await supabase.from("exercicios").insert({
    tema_id: texto(fd, "tema"),
    enunciado: texto(fd, "enunciado"),
    opcoes,
    correta,
    explicacao: texto(fd, "explicacao") || null,
    origem: "professor",
    autor_id: perfil.id,
    estado: "pendente",
  });
  if (error) return { erro: mensagemErro(error.message) };
  revalidatePath("/professor");
  return { ok: "Exercício enviado. Fica pendente até ser aprovado." };
}

export async function submeterResumo(_: Estado, fd: FormData): Promise<Estado> {
  const perfil = await exigirPerfil(["professor", "admin"]);
  if (!texto(fd, "tema")) return { erro: "Escolha o tema." };
  if (texto(fd, "conteudo").length < 30) return { erro: "O resumo é demasiado curto." };
  const supabase = await criarClienteServidor();
  const { error } = await supabase.from("resumos").insert({
    tema_id: texto(fd, "tema"),
    conteudo: texto(fd, "conteudo"),
    origem: "professor",
    autor_id: perfil.id,
    estado: "pendente",
  });
  if (error) return { erro: mensagemErro(error.message) };
  revalidatePath("/professor");
  return { ok: "Resumo enviado. Fica pendente até ser aprovado." };
}

export async function decidir(fd: FormData) {
  await exigirPerfil(["admin"]);
  const tabela = texto(fd, "tabela") === "resumos" ? "resumos" : "exercicios";
  const estado = texto(fd, "estado") === "aprovado" ? "aprovado" : "rejeitado";
  const supabase = await criarClienteServidor();
  await supabase.from(tabela).update({ estado }).eq("id", texto(fd, "id"));
  revalidatePath("/admin");
}
