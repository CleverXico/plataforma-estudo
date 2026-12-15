export default function Aviso({ estado }: { estado?: { erro?: string; ok?: string } }) {
  if (!estado) return null;
  if (estado.erro) return <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700">{estado.erro}</p>;
  if (estado.ok) return <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">{estado.ok}</p>;
  return null;
}
