"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import Modal from "@/components/Modal";
import { PageHeader, Badge, EmptyState } from "@/components/ui";
import { COTIZACIONES, ESTADOS_COTIZACION, getVendedor, fmtUSD, DESTINOS, VENDEDORES } from "@/lib/data";

export default function CotizacionesDB() {
  const [q, setQ] = useState("");
  const [destino, setDestino] = useState("Todos");
  const [estado, setEstado] = useState("Todos");
  const [vendedor, setVendedor] = useState("Todos");
  const [menu, setMenu] = useState(null);
  const [publicar, setPublicar] = useState(null);
  const [toast, setToast] = useState(null);
  const flash = (m) => { setToast(m); setTimeout(() => setToast(null), 2200); };

  const lista = COTIZACIONES.filter((c) => {
    if (q && !`${c.cliente} ${c.destino} ${c.id}`.toLowerCase().includes(q.toLowerCase())) return false;
    if (destino !== "Todos" && c.destino !== destino) return false;
    if (estado !== "Todos" && c.estado !== estado) return false;
    if (vendedor !== "Todos" && c.vendedor !== vendedor) return false;
    return true;
  });

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Base de Datos de Cotizaciones"
        subtitle="Repositorio histórico · Buscá, duplicá, versioná y publicá como oferta"
        breadcrumbs={[{ label: "Cotizaciones" }]}
        actions={<Link href="/cotizador/nueva" className="btn-gold"><Icon name="plus" className="w-4 h-4" strokeWidth={2.4} />Nueva cotización</Link>}
      />

      {/* Filtros */}
      <div className="card p-4 mb-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-1">
            <Icon name="search" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar…" className="input pl-9" />
          </div>
          <select value={destino} onChange={(e) => setDestino(e.target.value)} className="input"><option>Todos</option>{DESTINOS.map((d) => <option key={d.id}>{d.nombre}</option>)}</select>
          <select value={vendedor} onChange={(e) => setVendedor(e.target.value)} className="input"><option value="Todos">Todos los vendedores</option>{VENDEDORES.map((v) => <option key={v.id} value={v.id}>{v.nombre}</option>)}</select>
          <select value={estado} onChange={(e) => setEstado(e.target.value)} className="input"><option>Todos</option>{Object.entries(ESTADOS_COTIZACION).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select>
          <button onClick={() => { setQ(""); setDestino("Todos"); setEstado("Todos"); setVendedor("Todos"); }} className="btn-outline"><Icon name="refresh" className="w-4 h-4" />Limpiar</button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100 bg-slate-50/50">
              {["Cotización", "Cliente", "Destino", "Salida", "Monto", "Vendedor", "Estado", "Creada", ""].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
            </tr></thead>
            <tbody>
              {lista.map((c) => {
                const v = getVendedor(c.vendedor);
                return (
                  <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-semibold text-navy-800">{c.id}</td>
                    <td className="px-4 py-3 text-slate-600">{c.cliente}</td>
                    <td className="px-4 py-3 text-slate-600">{c.destino}</td>
                    <td className="px-4 py-3 text-slate-500">{c.salida}</td>
                    <td className="px-4 py-3 font-semibold text-navy-800">{fmtUSD(c.monto)}</td>
                    <td className="px-4 py-3 text-slate-600">{v?.nombre.split(" ")[0]}</td>
                    <td className="px-4 py-3"><Badge className={ESTADOS_COTIZACION[c.estado].clase}>{ESTADOS_COTIZACION[c.estado].label}</Badge></td>
                    <td className="px-4 py-3 text-slate-400 text-xs">{c.creada}</td>
                    <td className="px-4 py-3 relative">
                      <button onClick={() => setMenu(menu === c.id ? null : c.id)} className="text-slate-300 hover:text-slate-600 p-1"><Icon name="dots" className="w-4 h-4" /></button>
                      {menu === c.id && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setMenu(null)} />
                          <div className="absolute right-4 top-9 w-44 bg-white rounded-xl shadow-soft border border-slate-200 z-20 py-1 animate-scale-in">
                            <Link href="/cotizador/nueva" className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"><Icon name="eye" className="w-4 h-4 text-slate-400" />Ver / Editar</Link>
                            <button onClick={() => { setMenu(null); flash("Cotización duplicada"); }} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 w-full text-left"><Icon name="copy" className="w-4 h-4 text-slate-400" />Duplicar</button>
                            <button onClick={() => { setMenu(null); flash("Nueva versión creada"); }} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 w-full text-left"><Icon name="layers" className="w-4 h-4 text-slate-400" />Nueva versión</button>
                            <button onClick={() => { setMenu(null); setPublicar(c); }} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 w-full text-left"><Icon name="tag" className="w-4 h-4 text-slate-400" />Publicar como oferta</button>
                            <div className="border-t border-slate-100 my-1" />
                            <button onClick={() => { setMenu(null); flash("Cotización eliminada"); }} className="flex items-center gap-2 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 w-full text-left"><Icon name="trash" className="w-4 h-4" />Eliminar</button>
                          </div>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {lista.length === 0 && <EmptyState icon="database" title="Sin resultados" subtitle="Probá ajustar los filtros de búsqueda." />}
        </div>
      </div>

      <Modal open={!!publicar} onClose={() => setPublicar(null)} title="Publicar como oferta" subtitle={publicar ? `${publicar.id} · ${publicar.destino}` : ""}
        footer={<><button onClick={() => setPublicar(null)} className="btn-outline">Cancelar</button><button onClick={() => { setPublicar(null); flash("Publicada en la vidriera digital"); }} className="btn-gold"><Icon name="tag" className="w-4 h-4" />Publicar oferta</button></>}>
        <div className="space-y-4">
          <div className="rounded-xl bg-gold-50 border border-gold-100 p-3 flex items-start gap-2.5"><Icon name="sparkles" className="w-4 h-4 text-gold-600 mt-0.5" /><p className="text-xs text-gold-800">Convertí esta cotización en una oferta pública visible en tu vidriera digital.</p></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2"><label className="label">Título de la oferta</label><input className="input" defaultValue={`${publicar?.destino} desde ${publicar ? fmtUSD(Math.round(publicar.monto / publicar.pax)) : ""}`} /></div>
            <div><label className="label">Categoría</label><select className="input"><option>Caribe</option><option>Brasil</option><option>Europa</option><option>Nacionales</option><option>Escapadas</option><option>Último momento</option></select></div>
            <div><label className="label">Precio desde (USD)</label><input type="number" className="input" defaultValue={publicar ? Math.round(publicar.monto / publicar.pax) : 0} /></div>
          </div>
        </div>
      </Modal>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in"><Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
