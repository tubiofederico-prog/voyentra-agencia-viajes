import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHeader, Badge, SectionHeader } from "@/components/ui";
import { COTIZACIONES, ESTADOS_COTIZACION, getVendedor, fmtUSD } from "@/lib/data";

const MODOS = [
  { href: "/cotizador/nueva", icon: "calculator", title: "Cotización simple", desc: "Un destino con aéreos, hoteles, transfers, asistencia y excursiones.", color: "from-sky2-500 to-sky2-600" },
  { href: "/cotizador/multidestino", icon: "compass", title: "Multidestino", desc: "Armá un viaje con varios destinos y un timeline visual del recorrido.", color: "from-violet-500 to-violet-600" },
  { href: "/cotizador/multiopcion", icon: "layers", title: "Multiopción", desc: "Compará opción económica, estándar y premium para un mismo cliente.", color: "from-gold-400 to-gold-500" },
];

export default function CotizadorHome() {
  const recientes = COTIZACIONES.slice(0, 5);
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Cotizador de Viajes"
        subtitle="Generá cotizaciones turísticas profesionales en minutos"
        breadcrumbs={[{ label: "Cotizador" }]}
        actions={<Link href="/cotizador/nueva" className="btn-gold"><Icon name="plus" className="w-4 h-4" strokeWidth={2.4} />Nueva cotización</Link>}
      />

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {MODOS.map((m) => (
          <Link key={m.href} href={m.href} className="card card-hover p-6 group">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center text-white shadow-sm`}>
              <Icon name={m.icon} className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-navy-900 mt-4 group-hover:text-sky2-700">{m.title}</h3>
            <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">{m.desc}</p>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-navy-700 mt-4">Comenzar <Icon name="arrowRight" className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
          </Link>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="p-5 pb-0"><SectionHeader title="Cotizaciones recientes" action={<Link href="/cotizaciones" className="text-xs font-medium text-sky2-600 hover:underline">Ver todas</Link>} /></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
              <th className="px-5 py-3 font-semibold">Cotización</th><th className="px-5 py-3 font-semibold">Cliente</th><th className="px-5 py-3 font-semibold">Destino</th><th className="px-5 py-3 font-semibold">Monto</th><th className="px-5 py-3 font-semibold">Vendedor</th><th className="px-5 py-3 font-semibold">Estado</th><th className="px-5 py-3"></th>
            </tr></thead>
            <tbody>
              {recientes.map((c) => {
                const v = getVendedor(c.vendedor);
                return (
                  <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                    <td className="px-5 py-3 font-semibold text-navy-800">{c.id}</td>
                    <td className="px-5 py-3 text-slate-600">{c.cliente}</td>
                    <td className="px-5 py-3 text-slate-600">{c.destino}</td>
                    <td className="px-5 py-3 font-semibold text-navy-800">{fmtUSD(c.monto)}</td>
                    <td className="px-5 py-3 text-slate-600">{v?.nombre.split(" ")[0]}</td>
                    <td className="px-5 py-3"><Badge className={ESTADOS_COTIZACION[c.estado].clase}>{ESTADOS_COTIZACION[c.estado].label}</Badge></td>
                    <td className="px-5 py-3"><Link href="/cotizador/nueva" className="text-sky2-600 hover:underline text-xs font-medium">Abrir</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
