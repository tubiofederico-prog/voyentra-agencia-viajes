import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHeader, Avatar, KpiCard, ProgressBar } from "@/components/ui";
import { VENDEDORES, fmtUSD } from "@/lib/data";

export default function VendedoresPage() {
  const ranking = [...VENDEDORES].sort((a, b) => b.ingresos - a.ingresos);
  const totalVentas = VENDEDORES.reduce((s, v) => s + v.ventas, 0);
  const totalIngresos = VENDEDORES.reduce((s, v) => s + v.ingresos, 0);
  const promConv = Math.round(VENDEDORES.reduce((s, v) => s + v.conversion, 0) / VENDEDORES.length);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Equipo Comercial"
        subtitle="Desempeño y métricas de tus vendedores"
        breadcrumbs={[{ label: "Vendedores" }]}
        actions={<Link href="/admin" className="btn-outline"><Icon name="plus" className="w-4 h-4" />Gestionar equipo</Link>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <KpiCard icon="briefcase" label="Vendedores activos" value={VENDEDORES.length} accent="navy" />
        <KpiCard icon="checkCircle" label="Ventas del equipo" value={totalVentas} accent="emerald" />
        <KpiCard icon="dollar" label="Ingresos totales" value={fmtUSD(totalIngresos)} accent="gold" />
        <KpiCard icon="trending" label="Conversión promedio" value={`${promConv}%`} accent="sky" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ranking.map((v, i) => (
          <Link key={v.id} href={`/vendedores/${v.id}`} className="card card-hover p-5">
            <div className="flex items-start gap-3">
              <div className="relative">
                <Avatar initials={v.iniciales} color={v.color} size="w-14 h-14" text="text-lg" />
                {i === 0 && <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gold-400 text-navy-900 flex items-center justify-center text-xs"><Icon name="award" className="w-3.5 h-3.5" /></span>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-navy-900 truncate">{v.nombre}</div>
                <div className="text-xs text-slate-400">{v.rol}</div>
                <div className="text-xs text-slate-400 mt-0.5">#{i + 1} en ranking</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              <div><div className="text-lg font-bold text-navy-900">{v.oportunidades}</div><div className="text-[10px] text-slate-400 uppercase">Oport.</div></div>
              <div><div className="text-lg font-bold text-navy-900">{v.cotizaciones}</div><div className="text-[10px] text-slate-400 uppercase">Cotiz.</div></div>
              <div><div className="text-lg font-bold text-emerald-600">{v.ventas}</div><div className="text-[10px] text-slate-400 uppercase">Ventas</div></div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1.5"><span className="text-slate-500">Conversión</span><span className="font-semibold text-navy-800">{v.conversion}%</span></div>
              <ProgressBar value={v.conversion} color="bg-gradient-to-r from-sky2-400 to-sky2-500" />
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50 text-xs">
              <span className="flex items-center gap-1 text-slate-400"><Icon name="clock" className="w-3.5 h-3.5" />{v.respuesta}</span>
              <span className="font-semibold text-navy-800">{fmtUSD(v.ingresos)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
