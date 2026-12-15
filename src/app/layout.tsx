import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Cabecalho from "@/components/Cabecalho";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Estudar+ | Plataforma de estudo do 1.º ao 12.º ano",
  description: "Resumos, exercícios e tutor de IA para Português e Matemática, do 1.º ao 12.º ano.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-PT" className={`${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Cabecalho />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">{children}</main>
        <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
          Estudar+ · Plataforma gratuita de apoio ao estudo ·{" "}
          <a className="underline" href="/termos">Termos e privacidade</a>
        </footer>
      </body>
    </html>
  );
}
