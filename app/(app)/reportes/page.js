"use client";
import { useState } from "react";
import Icon from "@/components/Icon";
import { PageHeader, KpiCard, SectionHeader, Avatar } from "@/components/ui";
import { BarChart, HBarChart, DonutChart, LineChart, Funnel } from "@/components/Charts";
import {
  DASHBOARD_KPIS, fmtUSD, OPORTUNIDADES_POR_ETAPA, CONSULTAS_POR_CANAL, COTIZACIONES_POR_DESTINO,
  VENTAS_MENSUALES, MOTIVOS_PERDIDA, VENDEDORES, DESTINOS,
} from "@/lib/data";

export default function Reportes() {
  const [periodo, setPeriodo] = useState("Últimos 30 días");
  const [toast, setToast] = useState(null);
  const cotizPorVendedor = VENDEDORES.map((v) => ({ destino: v.nombre.split(" ")[0], valor: v.cotizaciones, colorClass: "bg-sky2-500" }));
  const ventasPorVendedor = VENDEDORES.map((v) => ({ destino: v.nombre.split(" ")[0], valor: v.ventas, colorClass: "bg-emerald-500" }));
  const topVendidos = [...DESTINOS].sort((a, b) => b.vendidas - a.vendidas).slice(0, 5).map((d) => ({ destino: d.nombre, valor: d.vendidas }));

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Métricas & Reportes"
        subtitle="Analítica comercial integral de tu agencia"
        breadcrumbs={[{ label: "Reportes" }]}
        actions={
          <>
            <select value={periodo} onChange={(e) => setPeriodo(e.target.value)} className="input !w-auto !py-2"><option>Últimos 7 días</option><option>Últimos 30 días</option><option>Este trimestre</option><option>Este año</option></select>
            <button onClick={() => { setToast("Reporte exportado (PDF)"); setTimeout(() => setToast(null), 2200); }} className="btn-gold"><Icon name="download" className="w-4 h-4" />Exportar reporte</button>
          </>
        }
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard icon="trending" label="Tasa de conversión" value={`${DASHBOARD_KPIS.conversion}%`} delta="+2.1%" accent="emerald" />
        <KpiCard icon="dollar" label="Valor prom. cotización" value={fmtUSD(4120)} delta="+6%" accent="navy" sub="Por cotización" />
        <KpiCard icon="award" label="Valor prom. venta" value={fmtUSD(5340)} delta="+8%" accent="gold" sub="Ticket promedio" />
        <KpiCard icon="clock" label="Tiempo prom. respuesta" value="11 min" delta="-3 min" deltaUp={false} accent="sky" sub="Primer contacto" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mt-4">
        <div className="card p-5 lg:col-span-2">
          <SectionHeader title="Evolución de ventas y cotizaciones" subtitle={periodo} />
          <LineChart data={VENTAS_MENSUALES} keys={[{ key: "cotizaciones", color: "#60b3fa", label: "Cotizaciones" }, { key: "ventas", color: "#10b981", label: "Ventas" }]} />
        </div>
        <div className="card p-5">
          <SectionHeader title="Consultas por canal" />
          <DonutChart data={CONSULTAS_POR_CANAL} />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mt-4">
        <div className="card p-5"><SectionHeader title="Conversión por etapa" subtitle="Embudo comercial" /><Funnel data={OPORTUNIDADES_POR_ETAPA} /></div>
        <div className="card p-5"><SectionHeader title="Destinos más cotizados" /><BarChart data={COTIZACIONES_POR_DESTINO} labelKey="destino" color="#1f3a66" /></div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mt-4">
        <div className="card p-5"><SectionHeader title="Cotizaciones por vendedor" /><HBarChart data={cotizPorVendedor} labelKey="destino" /></div>
        <div className="card p-5"><SectionHeader title="Ventas cerradas por vendedor" /><HBarChart data={ventasPorVendedor} labelKey="destino" /></div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mt-4">
        <div className="card p-5"><SectionHeader title="Destinos más vendidos" /><HBarChart data={topVendidos} labelKey="destino" suffix=" ventas" color="bg-gold-500" /></div>
        <div className="card p-5">
          <SectionHeader title="Oportunidades perdidas" subtitle="Motivos de pérdida" />
          <HBarChart data={MOTIVOS_PERDIDA.map((m) => ({ destino: m.motivo, valor: m.valor, colorClass: "bg-rose-400" }))} labelKey="destino" suffix="%" />
        </div>
        <div className="card p-5">
          <SectionHeader title="Ranking de desempeño" />
          <div className="space-y-3">
            {[...VENDEDORES].sort((a, b) => b.conversion - a.conversion).map((v, i) => (
              <div key={v.id} className="flex items-center gap-3">
                <span className={`text-xs font-bold w-4 ${i === 0 ? "text-gold-500" : "text-slate-400"}`}>{i + 1}</span>
                <Avatar initials={v.iniciales} color={v.color} size="w-8 h-8" text="text-xs" />
                <div className="flex-1 min-w-0"><div className="text-sm font-medium text-navy-800 truncate">{v.nombre}</div></div>
                <span className="text-sm font-semibold text-emerald-600">{v.conversion}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in"><Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
