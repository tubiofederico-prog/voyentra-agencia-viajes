import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHeader, Avatar, Badge, ProgressBar, KpiCard } from "@/components/ui";
import { BarChart } from "@/components/Charts";
import { getVendedor, OPORTUNIDADES, ETAPAS, fmtUSD, getEtapa, VENTAS_MENSUALES } from "@/lib/data";

export default function VendedorPerfil({ params }) {
  const { id } = params;
  const v = getVendedor(id);
  if (!v) return <div className="animate-fade-in"><PageHeader title="Vendedor no encontrado" breadcrumbs={[{ label: "Vendedores", href: "/vendedores" }]} /><Link href="/vendedores" className="btn-primary">Volver</Link></div>;

  const oportunidades = OPORTUNIDADES.filter((o) => o.vendedor === id);
  const ventasChart = VENTAS_MENSUALES.map((m) => ({ destino: m.mes, valor: Math.round(m.ventas / 3 + (id.charCodeAt(1) % 4)) }));

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={v.nombre}
        subtitle={`${v.rol} · ${v.email}`}
        breadcrumbs={[{ label: "Vendedores", href: "/vendedores" }, { label: v.nombre }]}
        actions={<Link href="/reportes" className="btn-outline"><Icon name="chart" className="w-4 h-4" />Ver en reportes</Link>}
      />

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="card p-6 text-center">
          <Avatar initials={v.iniciales} color={v.color} size="w-20 h-20 mx-auto" text="text-2xl" />
          <div className="font-bold text-navy-900 mt-3 text-lg">{v.nombre}</div>
          <div className="text-sm text-slate-400">{v.rol}</div>
          <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 mt-3">Conversión {v.conversion}%</Badge>
          <div className="grid grid-cols-2 gap-3 mt-5">
            <div className="rounded-xl bg-slate-50 p-3"><div className="text-lg font-bold text-navy-900">{v.respuesta}</div><div className="text-[10px] text-slate-400 uppercase">Resp. prom.</div></div>
            <div className="rounded-xl bg-slate-50 p-3"><div className="text-lg font-bold text-emerald-600">{fmtUSD(v.ingresos)}</div><div className="text-[10px] text-slate-400 uppercase">Ingresos</div></div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <KpiCard icon="target" label="Oportunidades" value={v.oportunidades} accent="violet" />
            <KpiCard icon="calculator" label="Cotizaciones" value={v.cotizaciones} accent="navy" />
            <KpiCard icon="checkCircle" label="Ventas" value={v.ventas} accent="emerald" />
          </div>
          <div className="card p-5">
            <h3 className="font-bold text-navy-900 mb-4">Ventas mensuales</h3>
            <BarChart data={ventasChart} labelKey="destino" color={v.color.includes("sky") ? "#3b94f6" : "#1f3a66"} />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mt-4">
        <div className="card p-5">
          <h3 className="font-bold text-navy-900 mb-4">Oportunidades actuales</h3>
          <div className="space-y-2">
            {oportunidades.length ? oportunidades.map((o) => {
              const et = getEtapa(o.etapa);
              return (
                <Link key={o.id} href={`/crm/oportunidad/${o.id}`} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50">
                  <span className={`w-2.5 h-2.5 rounded-full ${et.color}`} />
                  <div className="flex-1 min-w-0"><div className="text-sm font-medium text-navy-800 truncate">{o.clienteNombre}</div><div className="text-xs text-slate-400">{o.destino} · {et.nombre}</div></div>
                  <span className="text-sm font-semibold text-navy-800">{fmtUSD(o.monto)}</span>
                </Link>
              );
            }) : <p className="text-sm text-slate-400 text-center py-6">Sin oportunidades activas.</p>}
          </div>
        </div>
        <div className="card p-5">
          <h3 className="font-bold text-navy-900 mb-4">Actividad reciente</h3>
          <div className="space-y-1">
            {[
              { icon: "checkCircle", color: "text-emerald-600 bg-emerald-50", t: "Cerró venta de Punta Cana", d: "Hace 2 h" },
              { icon: "doc", color: "text-violet-600 bg-violet-50", t: "Envió propuesta a Gerardo L.", d: "Hace 5 h" },
              { icon: "phone", color: "text-sky2-600 bg-sky2-50", t: "Llamada de seguimiento", d: "Ayer" },
              { icon: "calculator", color: "text-navy-600 bg-navy-50", t: "Generó cotización COT-1063", d: "Ayer" },
            ].map((a, i) => (
              <div key={i} className="flex gap-3 py-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${a.color}`}><Icon name={a.icon} className="w-4 h-4" /></div>
                <div><div className="text-sm text-navy-800">{a.t}</div><div className="text-xs text-slate-400">{a.d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
