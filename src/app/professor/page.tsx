import { exigirPerfil } from "@/lib/perfil";
import { criarClienteServidor } from "@/lib/supabase/server";
import SeletorTema from "@/components/SeletorTema";
import { FormExercicio, FormResumo } from "@/components/FormsProfessor";

const ESTADOS: Record<string, string> = {
  pendente: "bg-amber-100 text-amber-800",
  aprovado: "bg-emerald-100 text-emerald-800",
  rejeitado: "bg-red-100 text-red-700",
};

export default async function PainelProfessor() {
  const perfil = await exigirPerfil(["professor", "admin"]);
  const supabase = await criarClienteServidor();
  const { data: temas } = await supabase.from("temas").select("id, disciplina_id, ano, titulo").order("disciplina_id").order("ano").order("ordem");
  const { data: meusEx } = await supabase.from("exercicios").select("id, enunciado, estado, temas(titulo)").eq("autor_id", perfil.id).order("criado_em", { ascending: false });
  const { data: meusRes } = await supabase.from("resumos").select("id, conteudo, estado, temas(titulo)").eq("autor_id", perfil.id).order("criado_em", { ascending: false });
  const envios = [
    ...(meusEx ?? []).map((e) => ({ id: e.id, tipo: "Exercício", texto: e.enunciado, estado: e.estado, tema: (e.temas as unknown as { titulo: string } | null)?.titulo })),
    ...(meusRes ?? []).map((r) => ({ id: r.id, tipo: "Resumo", texto: r.conteudo.slice(0, 90), estado: r.estado, tema: (r.temas as unknown as { titulo: string } | null)?.titulo })),
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Criar conteúdos</h1>
        <p className="text-slate-600">Os exercícios e resumos enviados ficam pendentes até serem revistos e aprovados.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="cartao"><h2 className="mb-3 text-xl font-extrabold">Novo exercício de escolha múltipla</h2><FormExercicio seletor={<SeletorTema temas={temas ?? []} />} /></section>
        <section className="cartao"><h2 className="mb-3 text-xl font-extrabold">Novo resumo</h2><FormResumo seletor={<SeletorTema temas={temas ?? []} />} /></section>
      </div>
      <section className="cartao">
        <h2 className="mb-3 text-xl font-extrabold">Os meus envios</h2>
        {envios.length ? (
          <ul className="divide-y divide-slate-100">
            {envios.map((e) => (
              <li key={e.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                <span><span className="font-bold">{e.tipo}</span> · {e.tema} · <span className="text-slate-600">{e.texto}</span></span>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${ESTADOS[e.estado]}`}>{e.estado}</span>
              </li>
            ))}
          </ul>
        ) : <p className="text-slate-500">Ainda não enviou conteúdos.</p>}
      </section>
    </div>
  );
}
