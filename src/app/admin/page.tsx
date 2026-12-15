import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { exigirPerfil } from "@/lib/perfil";
import { criarClienteServidor } from "@/lib/supabase/server";
import { decidir } from "@/app/actions";
import { disciplina, nomeAno } from "@/lib/constantes";
import SeletorTema from "@/components/SeletorTema";
import GerarIA from "@/components/GerarIA";

function Botoes({ tabela, id }: { tabela: string; id: string }) {
  return (
    <div className="flex gap-2">
      <form action={decidir}><input type="hidden" name="tabela" value={tabela} /><input type="hidden" name="id" value={id} /><input type="hidden" name="estado" value="aprovado" /><button className="botao !py-1.5">Aprovar</button></form>
      <form action={decidir}><input type="hidden" name="tabela" value={tabela} /><input type="hidden" name="id" value={id} /><input type="hidden" name="estado" value="rejeitado" /><button className="botao-secundario !py-1.5">Rejeitar</button></form>
    </div>
  );
}

export default async function Revisao() {
  await exigirPerfil(["admin"]);
  const supabase = await criarClienteServidor();
  const { data: temas } = await supabase.from("temas").select("id, disciplina_id, ano, titulo, dominio").order("disciplina_id").order("ano").order("ordem");
  const mapa = new Map((temas ?? []).map((t) => [t.id, t]));
  const { data: resumos } = await supabase.from("resumos").select("id, tema_id, conteudo, origem, autor_id, profiles(nome)").eq("estado", "pendente").order("criado_em");
  const { data: exercicios } = await supabase.rpc("exercicios_para_rever", { p_estado: "pendente" });
  const { count: nAlunos } = await supabase.from("profiles").select("id", { count: "exact", head: true }).eq("papel", "aluno");
  const { count: nEx } = await supabase.from("exercicios").select("id", { count: "exact", head: true }).eq("estado", "aprovado");
  const rotulo = (id: string) => {
    const t = mapa.get(id);
    return t ? `${disciplina(t.disciplina_id)?.nome} · ${nomeAno(t.ano)} · ${t.titulo}` : "";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Revisão de conteúdos</h1>
        <p className="text-slate-600">{nAlunos ?? 0} alunos registados · {nEx ?? 0} exercícios publicados · {temas?.length ?? 0} temas</p>
      </div>
      <section className="cartao">
        <h2 className="mb-1 text-xl font-extrabold">Gerar conteúdos com IA</h2>
        <p className="mb-3 text-sm text-slate-600">Cria um resumo e cinco exercícios para o tema escolhido. Ficam pendentes até os aprovar.</p>
        <GerarIA seletor={<SeletorTema temas={temas ?? []} />} />
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold">Resumos pendentes ({resumos?.length ?? 0})</h2>
        {resumos?.map((r) => (
          <div key={r.id} className="cartao space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-slate-500">{rotulo(r.tema_id)} · {r.origem === "ia" ? "Gerado por IA" : `Professor: ${(r.profiles as unknown as { nome: string } | null)?.nome ?? ""}`}</p>
              <Botoes tabela="resumos" id={r.id} />
            </div>
            <div className="prosa max-h-96 overflow-y-auto rounded-xl bg-slate-50 p-4"><ReactMarkdown remarkPlugins={[remarkGfm]}>{r.conteudo}</ReactMarkdown></div>
          </div>
        ))}
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold">Exercícios pendentes ({exercicios?.length ?? 0})</h2>
        {(exercicios ?? []).map((e: { id: string; tema_id: string; enunciado: string; opcoes: string[]; correta: number; explicacao: string | null; origem: string }) => (
          <div key={e.id} className="cartao space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-slate-500">{rotulo(e.tema_id)} · {e.origem === "ia" ? "Gerado por IA" : "Professor"}</p>
              <Botoes tabela="exercicios" id={e.id} />
            </div>
            <p className="font-bold">{e.enunciado}</p>
            <ol className="grid gap-1 text-sm sm:grid-cols-2">
              {e.opcoes.map((o, i) => (
                <li key={i} className={`rounded-lg px-3 py-1.5 ${i === e.correta ? "bg-emerald-100 font-bold text-emerald-800" : "bg-slate-50"}`}>{String.fromCharCode(65 + i)}) {o}</li>
              ))}
            </ol>
            {e.explicacao && <p className="text-sm text-slate-600">Explicação: {e.explicacao}</p>}
          </div>
        ))}
      </section>
    </div>
  );
}
