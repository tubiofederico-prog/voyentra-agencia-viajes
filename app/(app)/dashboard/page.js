import Link from "next/link";
import Icon from "@/components/Icon";
import { KpiCard, PageHeader, SectionHeader, Badge, ProgressBar, Avatar } from "@/components/ui";
import { BarChart, Funnel, DonutChart, LineChart } from "@/components/Charts";
import {
  DASHBOARD_KPIS, fmtUSD, fmtNum, ACTIVIDAD_RECIENTE, OPORTUNIDADES_POR_ETAPA,
  COTIZACIONES_POR_DESTINO, CONSULTAS_POR_CANAL, VENDEDORES, DESTINOS, VENTAS_MENSUALES,
} from "@/lib/data";

export default function DashboardPage() {
  const topVendedores = [...VENDEDORES].sort((a, b) => b.ingresos - a.ingresos).slice(0, 5);
  const topCotizados = [...DESTINOS].sort((a, b) => b.cotizadas - a.cotizadas).slice(0, 4);
  const topVendidos = [...DESTINOS].sort((a, b) => b.vendidas - a.vendidas).slice(0, 4);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Dashboard Ejecutivo"
        subtitle="Resumen comercial · Julio 2025 · Actualizado hace 5 minutos"
        breadcrumbs={[{ label: "Dashboard" }]}
        actions={
          <>
            <Link href="/reportes" className="btn-outline"><Icon name="chart" className="w-4 h-4" />Ver reportes</Link>
            <Link href="/crm" className="btn-outline"><Icon name="kanban" className="w-4 h-4" />Ver CRM</Link>
            <Link href="/ofertas" className="btn-outline"><Icon name="tag" className="w-4 h-4" />Ver ofertas</Link>
            <Link href="/cotizador/nueva" className="btn-gold"><Icon name="plus" className="w-4 h-4" strokeWidth={2.4} />Nueva cotización</Link>
          </>
        }
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard icon="inbox" label="Consultas recibidas" value={fmtNum(DASHBOARD_KPIS.consultas)} delta="+12%" accent="sky" sub="Este mes" />
        <KpiCard icon="target" label="Oportunidades activas" value={fmtNum(DASHBOARD_KPIS.oportunidades)} delta="+5%" accent="violet" sub="En pipeline" />
        <KpiCard icon="calculator" label="Cotizaciones generadas" value={fmtNum(DASHBOARD_KPIS.cotizaciones)} delta="+18%" accent="navy" sub="Este mes" />
        <KpiCard icon="checkCircle" label="Ventas cerradas" value={fmtNum(DASHBOARD_KPIS.ventas)} delta="+9%" accent="emerald" sub="Este mes" />
        <KpiCard icon="trending" label="Tasa de conversión" value={`${DASHBOARD_KPIS.conversion}%`} delta="+2.1%" accent="gold" sub="Consulta → venta" />
        <KpiCard icon="dollar" label="Ingresos estimados" value={fmtUSD(DASHBOARD_KPIS.ingresos)} delta="+14%" accent="emerald" sub="Pipeline + cerrado" />
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-4 mt-4">
        <div className="card p-5 lg:col-span-2">
          <SectionHeader title="Evolución comercial" subtitle="Ventas y cotizaciones por mes" />
          <LineChart
            data={VENTAS_MENSUALES}
            keys={[
              { key: "cotizaciones", color: "#60b3fa", label: "Cotizaciones" },
              { key: "ventas", color: "#1f3a66", label: "Ventas" },
            ]}
          />
        </div>
        <div className="card p-5">
          <SectionHeader title="Consultas por canal" />
          <DonutChart data={CONSULTAS_POR_CANAL} />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mt-4">
        <div className="card p-5">
          <SectionHeader title="Oportunidades por etapa" subtitle="Embudo comercial" />
          <Funnel data={OPORTUNIDADES_POR_ETAPA} />
        </div>
        <div className="card p-5">
          <SectionHeader title="Cotizaciones por destino" />
          <BarChart data={COTIZACIONES_POR_DESTINO} labelKey="destino" color="#1f3a66" />
        </div>
        {/* Ranking vendedores */}
        <div className="card p-5">
          <SectionHeader title="Ranking de vendedores" action={<Link href="/vendedores" className="text-xs font-medium text-sky2-600 hover:underline">Ver todos</Link>} />
          <div className="space-y-3">
            {topVendedores.map((v, i) => (
              <Link key={v.id} href={`/vendedores/${v.id}`} className="flex items-center gap-3 group">
                <span className={`text-xs font-bold w-5 text-center ${i === 0 ? "text-gold-500" : "text-slate-400"}`}>
                  {i + 1}
                </span>
                <Avatar initials={v.iniciales} color={v.color} size="w-8 h-8" text="text-xs" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-navy-800 group-hover:text-sky2-700 truncate">{v.nombre}</div>
                  <div className="text-xs text-slate-400">{v.ventas} ventas · {v.conversion}% conv.</div>
                </div>
                <span className="text-sm font-semibold text-navy-800">{fmtUSD(v.ingresos)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Destinos + Actividad */}
      <div className="grid lg:grid-cols-3 gap-4 mt-4">
        {/* Destinos */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:col-span-1">
          <div className="card p-5">
            <SectionHeader title="Destinos más cotizados" />
            <div className="space-y-2.5">
              {topCotizados.map((d) => (
                <div key={d.id} className="flex items-center gap-3">
                  <span className="text-lg">{d.emoji}</span>
                  <span className="flex-1 text-sm text-slate-600">{d.nombre}</span>
                  <span className="text-sm font-semibold text-navy-800">{d.cotizadas}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="card p-5">
          <SectionHeader title="Destinos más vendidos" />
          <div className="space-y-3">
            {topVendidos.map((d) => (
              <div key={d.id}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="flex items-center gap-2 text-sm text-slate-600"><span className="text-base">{d.emoji}</span>{d.nombre}</span>
                  <span className="text-sm font-semibold text-navy-800">{d.vendidas} ventas</span>
                </div>
                <ProgressBar value={(d.vendidas / 16) * 100} color="bg-gradient-to-r from-gold-400 to-gold-500" />
              </div>
            ))}
          </div>
        </div>

        {/* Actividad reciente */}
        <div className="card p-5">
          <SectionHeader title="Actividad reciente" action={<span className="chip bg-emerald-50 text-emerald-600"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />En vivo</span>} />
          <div className="space-y-1">
            {ACTIVIDAD_RECIENTE.map((a) => (
              <div key={a.id} className="flex gap-3 py-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${a.color}`}>
                  <Icon name={a.icon} className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-600 leading-snug">
                    {a.texto} <span className="font-medium text-navy-800">{a.destacado}</span>
                    {a.monto && <span className="font-semibold text-emerald-600"> · {a.monto}</span>}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{a.hora}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
