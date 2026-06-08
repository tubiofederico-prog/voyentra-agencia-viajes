"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import Modal from "@/components/Modal";
import { PageHeader, Badge, Avatar, ChannelPill, KpiCard } from "@/components/ui";
import { CLIENTES, CANALES, fmtUSD } from "@/lib/data";

export default function ClientesPage() {
  const [q, setQ] = useState("");
  const [vista, setVista] = useState("grid");
  const [nuevo, setNuevo] = useState(false);
  const [toast, setToast] = useState(null);
  const lista = CLIENTES.filter((c) => `${c.nombre} ${c.email} ${c.ultimoDestino}`.toLowerCase().includes(q.toLowerCase()));

  const totalComprado = CLIENTES.reduce((s, c) => s + c.totalComprado, 0);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Clientes"
        subtitle="Gestioná tu cartera de clientes y su historial comercial"
        breadcrumbs={[{ label: "Clientes" }]}
        actions={<button onClick={() => setNuevo(true)} className="btn-gold"><Icon name="plus" className="w-4 h-4" strokeWidth={2.4} />Nuevo cliente</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <KpiCard icon="users" label="Total clientes" value={CLIENTES.length} accent="navy" />
        <KpiCard icon="star" label="Clientes VIP" value={CLIENTES.filter((c) => c.estado.includes("VIP")).length} accent="gold" />
        <KpiCard icon="dollar" label="Total facturado" value={fmtUSD(totalComprado)} accent="emerald" />
        <KpiCard icon="trending" label="Activos" value={CLIENTES.filter((c) => c.estado.includes("activo") || c.estado.includes("VIP")).length} accent="sky" />
      </div>

      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Icon name="search" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar cliente…" className="input pl-9" />
        </div>
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
          <button onClick={() => setVista("grid")} className={`p-1.5 rounded ${vista === "grid" ? "bg-white shadow-sm text-navy-700" : "text-slate-400"}`}><Icon name="grid" className="w-4 h-4" /></button>
          <button onClick={() => setVista("list")} className={`p-1.5 rounded ${vista === "list" ? "bg-white shadow-sm text-navy-700" : "text-slate-400"}`}><Icon name="list" className="w-4 h-4" /></button>
        </div>
      </div>

      {vista === "grid" ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {lista.map((c) => (
            <Link key={c.id} href={`/clientes/${c.id}`} className="card card-hover p-5">
              <div className="flex items-start gap-3">
                <Avatar initials={c.iniciales} color="bg-gradient-to-br from-navy-700 to-navy-800" size="w-12 h-12" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-navy-900 truncate">{c.nombre}</div>
                  <div className="text-xs text-slate-400">{c.ciudad}</div>
                </div>
                <Badge className={c.estado.includes("VIP") ? "bg-gold-50 text-gold-700 border-gold-200" : c.estado.includes("activo") ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-500 border-slate-200"}>{c.estado}</Badge>
              </div>
              <div className="mt-3 space-y-1.5 text-sm">
                <div className="flex items-center gap-2 text-slate-500"><Icon name="phone" className="w-3.5 h-3.5 text-slate-400" />{c.telefono}</div>
                <div className="flex items-center gap-2 text-slate-500"><Icon name="pin" className="w-3.5 h-3.5 text-slate-400" />{c.ultimoDestino}</div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50">
                <ChannelPill canal={c.canal} channelMap={CANALES} />
                <div className="text-right"><div className="text-xs text-slate-400">{c.cotizaciones} cotiz.</div><div className="text-sm font-semibold text-emerald-600">{fmtUSD(c.totalComprado)}</div></div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-slate-400 uppercase border-b border-slate-100 bg-slate-50/50">{["Cliente", "Canal", "Último destino", "Cotizaciones", "Comprado", "Estado"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
            <tbody>
              {lista.map((c) => (
                <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="px-4 py-3"><Link href={`/clientes/${c.id}`} className="flex items-center gap-2.5"><Avatar initials={c.iniciales} color="bg-navy-700" size="w-8 h-8" text="text-xs" /><div><div className="font-medium text-navy-800">{c.nombre}</div><div className="text-xs text-slate-400">{c.email}</div></div></Link></td>
                  <td className="px-4 py-3"><ChannelPill canal={c.canal} channelMap={CANALES} /></td>
                  <td className="px-4 py-3 text-slate-600">{c.ultimoDestino}</td>
                  <td className="px-4 py-3 text-slate-600">{c.cotizaciones}</td>
                  <td className="px-4 py-3 font-semibold text-emerald-600">{fmtUSD(c.totalComprado)}</td>
                  <td className="px-4 py-3"><Badge className={c.estado.includes("VIP") ? "bg-gold-50 text-gold-700 border-gold-200" : "bg-slate-50 text-slate-500 border-slate-200"}>{c.estado}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={nuevo} onClose={() => setNuevo(false)} title="Nuevo cliente"
        footer={<><button onClick={() => setNuevo(false)} className="btn-outline">Cancelar</button><button onClick={() => { setNuevo(false); setToast("Cliente creado"); setTimeout(() => setToast(null), 2000); }} className="btn-primary">Crear cliente</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Nombre completo</label><input className="input" /></div>
          <div><label className="label">Teléfono</label><input className="input" /></div>
          <div><label className="label">Email</label><input className="input" /></div>
          <div><label className="label">Canal de origen</label><select className="input"><option>WhatsApp</option><option>Instagram</option><option>Facebook</option><option>Web</option></select></div>
          <div><label className="label">Ciudad</label><input className="input" /></div>
        </div>
      </Modal>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in"><Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
