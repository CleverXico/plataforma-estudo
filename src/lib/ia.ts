import { createOpenAI } from "@ai-sdk/openai";

// Se existir OPENAI_API_KEY, usa a OpenAI diretamente; caso contrário, usa o AI Gateway do Vercel (Claude).
const openai = process.env.OPENAI_API_KEY ? createOpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export function modeloTutor() {
  return openai ? openai("gpt-5.4-mini") : "anthropic/claude-sonnet-5.5";
}

export function modeloConteudos() {
  return openai ? openai("gpt-5.4") : "anthropic/claude-opus-5.5";
}
