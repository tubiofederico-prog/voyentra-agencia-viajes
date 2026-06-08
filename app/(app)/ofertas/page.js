"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHeader, Badge, KpiCard } from "@/components/ui";
import { OFERTAS, CATEGORIAS_OFERTA, fmtUSD, fmtNum } from "@/lib/data";

const ESTADO_OFERTA = {
  activa: { label: "Activa", clase: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  pausada: { label: "Pausada", clase: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500" },
  vencida: { label: "Vencida", clase: "bg-rose-50 text-rose-600 border-rose-200", dot: "bg-rose-400" },
};

export default function OfertasAdmin() {
  const [cat, setCat] = useState("Todas");
  const [items, setItems] = useState(OFERTAS);
  const [menu, setMenu] = useState(null);
  const [toast, setToast] = useState(null);
  const flash = (m) => { setToast(m); setTimeout(() => setToast(null), 2200); };

  const setEstado = (id, estado) => { setItems((p) => p.map((o) => (o.id === id ? { ...o, estado } : o))); setMenu(null); flash(`Oferta ${estado === "activa" ? "activada" : estado === "pausada" ? "pausada" : "vencida"}`); };
  const toggleDestacar = (id) => { setItems((p) => p.map((o) => (o.id === id ? { ...o, destacada: !o.destacada } : o))); setMenu(null); flash("Destacado actualizado"); };

  const lista = items.filter((o) => cat === "Todas" || o.categoria === cat);
  const activas = items.filter((o) => o.estado === "activa").length;
  const consultas = items.reduce((s, o) => s + o.consultas, 0);
  const vistas = items.reduce((s, o) => s + o.vistas, 0);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Ofertas & Vidriera Digital"
        subtitle="Publicá y administrá los paquetes turísticos de tu vidriera"
        breadcrumbs={[{ label: "Ofertas" }]}
        actions={
          <>
            <Link href="/ofertas-publicas" target="_blank" className="btn-outline"><Icon name="globe" className="w-4 h-4" />Ver vidriera pública</Link>
            <Link href="/ofertas/nueva" className="btn-gold"><Icon name="plus" className="w-4 h-4" strokeWidth={2.4} />Nueva oferta</Link>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <KpiCard icon="tag" label="Ofertas activas" value={activas} accent="emerald" />
        <KpiCard icon="eye" label="Vistas totales" value={fmtNum(vistas)} accent="sky" />
        <KpiCard icon="inbox" label="Consultas generadas" value={consultas} accent="gold" />
        <KpiCard icon="fire" label="Ofertas destacadas" value={items.filter((o) => o.destacada).length} accent="rose" />
      </div>

      <div className="flex gap-1.5 mb-4 flex-wrap">
        {CATEGORIAS_OFERTA.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`chip border ${cat === c ? "bg-navy-800 text-white border-navy-800" : "bg-white text-slate-500 border-slate-200"}`}>{c}</button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {lista.map((o) => {
          const st = ESTADO_OFERTA[o.estado];
          return (
            <div key={o.id} className="card card-hover overflow-hidden">
              <div className={`h-32 bg-gradient-to-br ${o.img} relative flex items-end p-4`}>
                <span className="absolute top-3 left-3 text-3xl">{o.emoji}</span>
                {o.destacada && <Badge className="absolute top-3 right-3 bg-gold-400 text-navy-900 border-gold-400"><Icon name="fire" className="w-3 h-3" />Destacada</Badge>}
                <div className="text-white"><div className="font-bold drop-shadow">{o.titulo}</div><div className="text-xs text-white/80">{o.regimen} · {o.noches} noches</div></div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <Badge className={st.clase} dot={st.dot}>{st.label}</Badge>
                  <span className="text-xs text-slate-400">{o.salida}</span>
                </div>
                <div className="flex items-end gap-2 mt-3">
                  <span className="text-2xl font-bold text-navy-900">{fmtUSD(o.precio)}</span>
                  {o.precioAnterior > o.precio && <span className="text-sm text-slate-400 line-through mb-1">{fmtUSD(o.precioAnterior)}</span>}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{o.hotel}</div>
                <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Icon name="eye" className="w-3.5 h-3.5" />{fmtNum(o.vistas)}</span>
                  <span className="flex items-center gap-1"><Icon name="inbox" className="w-3.5 h-3.5" />{o.consultas} consultas</span>
                </div>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-50 relative">
                  <Link href="/ofertas/nueva" className="btn-outline flex-1 !py-2 text-xs"><Icon name="edit" className="w-3.5 h-3.5" />Editar</Link>
                  {o.estado === "activa"
                    ? <button onClick={() => setEstado(o.id, "pausada")} className="btn-outline !px-2.5 !py-2"><Icon name="pause" className="w-4 h-4" /></button>
                    : <button onClick={() => setEstado(o.id, "activa")} className="btn-outline !px-2.5 !py-2 text-emerald-600"><Icon name="play" className="w-4 h-4" /></button>}
                  <button onClick={() => setMenu(menu === o.id ? null : o.id)} className="btn-outline !px-2.5 !py-2"><Icon name="dots" className="w-4 h-4" /></button>
                  {menu === o.id && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setMenu(null)} />
                      <div className="absolute right-0 bottom-11 w-44 bg-white rounded-xl shadow-soft border border-slate-200 z-20 py-1 animate-scale-in">
                        <button onClick={() => toggleDestacar(o.id)} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 w-full text-left"><Icon name="fire" className="w-4 h-4 text-gold-500" />{o.destacada ? "Quitar destacado" : "Destacar"}</button>
                        <button onClick={() => { setMenu(null); flash("Editar precio y disponibilidad"); }} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 w-full text-left"><Icon name="dollar" className="w-4 h-4 text-slate-400" />Editar precio</button>
                        <button onClick={() => setEstado(o.id, "vencida")} className="flex items-center gap-2 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 w-full text-left"><Icon name="clock" className="w-4 h-4" />Vencer oferta</button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in"><Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
