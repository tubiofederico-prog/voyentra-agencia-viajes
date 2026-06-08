"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import Modal from "@/components/Modal";
import { OFERTAS, CATEGORIAS_OFERTA, fmtUSD, AGENCY } from "@/lib/data";

export default function VidrieraPublica() {
  const [cat, setCat] = useState("Todas");
  const [precio, setPrecio] = useState(4000);
  const [consulta, setConsulta] = useState(null);
  const [enviado, setEnviado] = useState(false);

  const visibles = OFERTAS.filter((o) => o.estado === "activa")
    .filter((o) => cat === "Todas" || o.categoria === cat)
    .filter((o) => o.precio <= precio);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top nav */}
      <header className="sticky top-0 z-20 glass-topbar border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center"><Icon name="plane" className="w-5 h-5 text-navy-900" fill /></div>
            <div><div className="font-bold text-navy-900 leading-none">{AGENCY.name}</div><div className="text-[10px] text-gold-600 uppercase tracking-[0.18em]">{AGENCY.tagline}</div></div>
          </Link>
          <div className="flex items-center gap-2">
            <a href="#ofertas" className="text-sm text-slate-500 hover:text-navy-700 px-3 py-2 hidden sm:block">Ofertas</a>
            <button onClick={() => setConsulta({ titulo: "Consulta general" })} className="btn-primary">Contactar asesor</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 text-white overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-sky2-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
          <span className="chip bg-white/10 text-gold-300 border border-white/10 mb-5"><Icon name="fire" className="w-3.5 h-3.5" />Ofertas de la semana</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">Tu próximo viaje<br /><span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">empieza acá</span></h1>
          <p className="mt-5 text-lg text-slate-300 max-w-xl mx-auto">Paquetes seleccionados con los mejores precios. Financiación en cuotas y asesoría personalizada.</p>
          <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
            <a href="#ofertas" className="btn-gold px-6 py-3 text-base">Ver ofertas <Icon name="arrowDown" className="w-4 h-4" /></a>
          </div>
        </div>
      </section>

      {/* Filtros + grid */}
      <section id="ofertas" className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex gap-1.5 flex-wrap">
            {CATEGORIAS_OFERTA.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`chip border ${cat === c ? "bg-navy-800 text-white border-navy-800" : "bg-white text-slate-500 border-slate-200"}`}>{c}</button>
            ))}
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-500 whitespace-nowrap">Hasta {fmtUSD(precio)}</span>
            <input type="range" min={500} max={4000} step={100} value={precio} onChange={(e) => setPrecio(Number(e.target.value))} className="accent-gold-500 w-32" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibles.map((o) => {
            const desc = Math.round(((o.precioAnterior - o.precio) / o.precioAnterior) * 100);
            return (
              <div key={o.id} className="card card-hover overflow-hidden group">
                <div className={`h-44 bg-gradient-to-br ${o.img} relative flex items-end p-4`}>
                  <span className="absolute top-3 left-3 text-4xl">{o.emoji}</span>
                  {desc > 0 && <span className="absolute top-3 right-3 chip bg-rose-500 text-white">-{desc}%</span>}
                  <div className="text-white"><div className="font-bold text-lg drop-shadow">{o.titulo}</div><div className="text-xs text-white/90">{o.destino} · {o.salida}</div></div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500"><Icon name="bed" className="w-3.5 h-3.5" />{o.hotel}</div>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-2">
                    <span className="flex items-center gap-1"><Icon name="clock" className="w-3.5 h-3.5" />{o.noches} noches</span>
                    <span className="flex items-center gap-1"><Icon name="shield" className="w-3.5 h-3.5" />{o.regimen}</span>
                  </div>
                  <div className="flex items-end justify-between mt-3 pt-3 border-t border-slate-50">
                    <div>
                      <div className="text-xs text-slate-400">Desde</div>
                      <div className="flex items-end gap-1.5"><span className="text-2xl font-bold text-navy-900">{fmtUSD(o.precio)}</span>{o.precioAnterior > o.precio && <span className="text-xs text-slate-400 line-through mb-1">{fmtUSD(o.precioAnterior)}</span>}</div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Link href={`/ofertas-publicas/${o.id}`} className="btn-outline flex-1 !py-2 text-xs">Ver detalle</Link>
                    <button onClick={() => setConsulta(o)} className="btn-gold flex-1 !py-2 text-xs">Consultar</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {visibles.length === 0 && <div className="text-center py-16 text-slate-400">No hay ofertas para este filtro. Probá ampliar el rango de precio.</div>}
      </section>

      <footer className="bg-navy-900 text-slate-400 py-10 mt-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm">
          <div className="font-bold text-white text-lg">{AGENCY.name}</div>
          <p className="mt-2">{AGENCY.email} · {AGENCY.phone}</p>
          <p className="text-xs mt-3 text-slate-500">{AGENCY.address} · Prototipo visual de demostración</p>
        </div>
      </footer>

      {/* Modal consulta */}
      <Modal open={!!consulta} onClose={() => { setConsulta(null); setEnviado(false); }} title={enviado ? "¡Consulta enviada!" : "Consultar oferta"} subtitle={enviado ? "" : consulta?.titulo}
        footer={enviado ? <button onClick={() => { setConsulta(null); setEnviado(false); }} className="btn-primary w-full">Cerrar</button> : <><button onClick={() => setConsulta(null)} className="btn-outline">Cancelar</button><button onClick={() => setEnviado(true)} className="btn-gold"><Icon name="send" className="w-4 h-4" />Enviar consulta</button></>}>
        {enviado ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto"><Icon name="checkCircle" className="w-8 h-8" /></div>
            <p className="text-navy-800 font-semibold mt-4">Recibimos tu consulta</p>
            <p className="text-sm text-slate-500 mt-1">Un asesor de {AGENCY.name} te contactará dentro de las próximas 2 horas hábiles.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Nombre</label><input className="input" placeholder="Tu nombre" /></div>
              <div><label className="label">Teléfono</label><input className="input" placeholder="+54 9 ..." /></div>
            </div>
            <div><label className="label">Email</label><input className="input" placeholder="tu@email.com" /></div>
            <div><label className="label">Pasajeros</label><input type="number" className="input" defaultValue={2} /></div>
            <div><label className="label">Mensaje</label><textarea rows={2} className="input" defaultValue={consulta?.titulo ? `Hola, me interesa la oferta de ${consulta.destino || consulta.titulo}. ¿Me pueden dar más información?` : ""} /></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
