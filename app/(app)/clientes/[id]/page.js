"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHeader, Badge, Avatar, ChannelPill } from "@/components/ui";
import { getCliente, CANALES, COTIZACIONES, OPORTUNIDADES, fmtUSD, getVendedor } from "@/lib/data";

export default function ClienteDetalle({ params }) {
  const { id } = params;
  const c = getCliente(id);
  const [tab, setTab] = useState("cotizaciones");

  if (!c) return <div className="animate-fade-in"><PageHeader title="Cliente no encontrado" breadcrumbs={[{ label: "Clientes", href: "/clientes" }]} /><Link href="/clientes" className="btn-primary">Volver</Link></div>;

  const cotizaciones = COTIZACIONES.filter((x) => x.clienteId === id);
  const oportunidades = OPORTUNIDADES.filter((x) => x.cliente === id);
  const v = getVendedor(c.vendedor);

  const tabs = [
    { key: "cotizaciones", label: "Cotizaciones", icon: "calculator" },
    { key: "compras", label: "Compras", icon: "checkCircle" },
    { key: "conversaciones", label: "Conversaciones", icon: "inbox" },
    { key: "notas", label: "Notas internas", icon: "note" },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={c.nombre}
        subtitle={`${c.ciudad} · Cliente desde ${c.desde}`}
        breadcrumbs={[{ label: "Clientes", href: "/clientes" }, { label: c.nombre }]}
        actions={
          <>
            <Link href="/omnicanal" className="btn-outline"><Icon name="inbox" className="w-4 h-4" />Ver conversación</Link>
            <Link href="/cotizador/nueva" className="btn-gold"><Icon name="calculator" className="w-4 h-4" />Nueva cotización</Link>
          </>
        }
      />

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Perfil */}
        <div className="space-y-4">
          <div className="card p-5 text-center">
            <Avatar initials={c.iniciales} color="bg-gradient-to-br from-navy-700 to-navy-800" size="w-20 h-20 mx-auto" text="text-2xl" />
            <div className="font-bold text-navy-900 mt-3 text-lg">{c.nombre}</div>
            <Badge className={c.estado.includes("VIP") ? "bg-gold-50 text-gold-700 border-gold-200 mt-2" : "bg-emerald-50 text-emerald-700 border-emerald-200 mt-2"}>{c.estado}</Badge>
            <div className="flex flex-wrap gap-1.5 justify-center mt-3">
              {c.etiquetas.map((t) => <span key={t} className="chip bg-slate-100 text-slate-600">{t}</span>)}
            </div>
          </div>
          <div className="card p-5 space-y-3 text-sm">
            <div className="flex items-center gap-2.5 text-slate-600"><Icon name="phone" className="w-4 h-4 text-slate-400" />{c.telefono}</div>
            <div className="flex items-center gap-2.5 text-slate-600"><Icon name="mail" className="w-4 h-4 text-slate-400" />{c.email}</div>
            <div className="flex items-center gap-2.5 text-slate-600"><Icon name="pin" className="w-4 h-4 text-slate-400" />{c.ciudad}</div>
            <div className="flex items-center gap-2.5 text-slate-600"><ChannelPill canal={c.canal} channelMap={CANALES} /></div>
          </div>
          <div className="card p-5">
            <div className="text-xs text-slate-400 uppercase mb-2">Asesor asignado</div>
            <Link href={`/vendedores/${v?.id}`} className="flex items-center gap-3"><Avatar initials={v?.iniciales} color={v?.color} /><div><div className="text-sm font-semibold text-navy-900">{v?.nombre}</div><div className="text-xs text-slate-400">{v?.rol}</div></div></Link>
          </div>
        </div>

        {/* Main */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="card p-4 text-center"><div className="text-2xl font-bold text-navy-900">{c.cotizaciones}</div><div className="text-xs text-slate-400">Cotizaciones</div></div>
            <div className="card p-4 text-center"><div className="text-2xl font-bold text-emerald-600">{fmtUSD(c.totalComprado)}</div><div className="text-xs text-slate-400">Total comprado</div></div>
            <div className="card p-4 text-center"><div className="text-2xl font-bold text-navy-900">{oportunidades.length}</div><div className="text-xs text-slate-400">Oportunidades</div></div>
          </div>

          <div className="card overflow-hidden">
            <div className="flex border-b border-slate-100 overflow-x-auto">
              {tabs.map((t) => (
                <button key={t.key} onClick={() => setTab(t.key)} className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px whitespace-nowrap ${tab === t.key ? "border-navy-800 text-navy-900" : "border-transparent text-slate-400 hover:text-slate-600"}`}><Icon name={t.icon} className="w-4 h-4" />{t.label}</button>
              ))}
            </div>
            <div className="p-5">
              {tab === "cotizaciones" && (
                cotizaciones.length ? (
                  <div className="space-y-2">
                    {cotizaciones.map((q) => (
                      <Link key={q.id} href="/cotizador/nueva" className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50">
                        <div className="w-9 h-9 rounded-lg bg-navy-50 text-navy-600 flex items-center justify-center"><Icon name="calculator" className="w-4 h-4" /></div>
                        <div className="flex-1"><div className="text-sm font-medium text-navy-800">{q.id} · {q.destino}</div><div className="text-xs text-slate-400">{q.salida} · {q.pax} pax</div></div>
                        <span className="text-sm font-semibold text-navy-800">{fmtUSD(q.monto)}</span>
                      </Link>
                    ))}
                  </div>
                ) : <p className="text-sm text-slate-400 text-center py-6">Sin cotizaciones registradas.</p>
              )}
              {tab === "compras" && (
                c.totalComprado > 0 ? (
                  <div className="space-y-2">
                    {cotizaciones.filter((q) => q.estado === "vendida").map((q) => (
                      <div key={q.id} className="flex items-center gap-3 p-3 rounded-xl border border-emerald-100 bg-emerald-50/40">
                        <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center"><Icon name="checkCircle" className="w-4 h-4" /></div>
                        <div className="flex-1"><div className="text-sm font-medium text-navy-800">{q.destino}</div><div className="text-xs text-slate-400">{q.salida}</div></div>
                        <span className="text-sm font-semibold text-emerald-600">{fmtUSD(q.monto)}</span>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-sm text-slate-400 text-center py-6">Aún no realizó compras.</p>
              )}
              {tab === "conversaciones" && (
                <div className="space-y-2">
                  <Link href="/omnicanal" className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50">
                    <ChannelPill canal={c.canal} channelMap={CANALES} />
                    <div className="flex-1"><div className="text-sm text-navy-800">Consulta por {c.ultimoDestino}</div><div className="text-xs text-slate-400">Último contacto reciente</div></div>
                    <Icon name="chevronRight" className="w-4 h-4 text-slate-300" />
                  </Link>
                </div>
              )}
              {tab === "notas" && (
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-100"><p className="text-sm text-slate-600 leading-relaxed">{c.notas}</p></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
