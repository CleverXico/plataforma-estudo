import Link from "next/link";
import { obterPerfil } from "@/lib/perfil";
import { sair } from "@/app/actions";

export default async function Cabecalho() {
  const perfil = await obterPerfil();
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href={perfil ? "/painel" : "/"} className="flex items-center gap-2 text-xl font-black text-marca">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-marca text-white">E+</span>
          Estudar+
        </Link>
        {perfil ? (
          <nav className="flex flex-wrap items-center gap-1 text-sm font-bold sm:gap-3">
            {perfil.papel === "aluno" && (
              <>
                <Link className="rounded-lg px-2 py-1 hover:bg-slate-100" href="/aluno">Início</Link>
                <Link className="rounded-lg px-2 py-1 hover:bg-slate-100" href="/estudar/portugues">Português</Link>
                <Link className="rounded-lg px-2 py-1 hover:bg-slate-100" href="/estudar/matematica">Matemática</Link>
                <Link className="rounded-lg px-2 py-1 hover:bg-slate-100" href="/tutor">Tutor</Link>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">⭐ {perfil.pontos}</span>
              </>
            )}
            {perfil.papel === "encarregado" && (
              <Link className="rounded-lg px-2 py-1 hover:bg-slate-100" href="/encarregado">Educandos</Link>
            )}
            {(perfil.papel === "professor" || perfil.papel === "admin") && (
              <Link className="rounded-lg px-2 py-1 hover:bg-slate-100" href="/professor">Criar conteúdos</Link>
            )}
            {perfil.papel === "admin" && (
              <Link className="rounded-lg px-2 py-1 hover:bg-slate-100" href="/admin">Revisão</Link>
            )}
            {perfil.papel !== "aluno" && (
              <Link className="rounded-lg px-2 py-1 hover:bg-slate-100" href="/estudar/matematica">Conteúdos</Link>
            )}
            <form action={sair}>
              <button className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100">Sair</button>
            </form>
          </nav>
        ) : (
          <nav className="flex items-center gap-2 text-sm font-bold">
            <Link className="botao-secundario" href="/entrar">Entrar</Link>
            <Link className="botao" href="/registar">Criar conta</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
