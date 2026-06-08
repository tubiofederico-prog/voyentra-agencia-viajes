"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import Modal from "@/components/Modal";
import { getOferta, OFERTAS, fmtUSD, AGENCY } from "@/lib/data";

export default function OfertaPublicaDetalle({ params }) {
  const o = getOferta(params.id) || OFERTAS[0];
  const [consulta, setConsulta] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const desc = Math.round(((o.precioAnterior - o.precio) / o.precioAnterior) * 100);

  const incluye = ["Aéreos ida y vuelta con tasas", `${o.noches} noches en ${o.hotel}`, `Régimen ${o.regimen}`, "Traslados aeropuerto-hotel", "Asistencia al viajero", "Asesoría personalizada"];
  const otras = OFERTAS.filter((x) => x.id !== o.id && x.estado === "activa").slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-20 glass-topbar border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/ofertas-publicas" className="flex items-center gap-2 text-sm text-slate-500 hover:text-navy-700"><Icon name="chevronLeft" className="w-4 h-4" />Volver a ofertas</Link>
          <Link href="/" className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center"><Icon name="plane" className="w-4 h-4 text-navy-900" fill /></div><span className="font-bold text-navy-900">{AGENCY.name}</span></Link>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Hero img */}
        <div className={`h-64 sm:h-80 rounded-2xl bg-gradient-to-br ${o.img} relative flex items-end p-6 overflow-hidden`}>
          <span className="absolute top-5 left-6 text-6xl">{o.emoji}</span>
          {desc > 0 && <span className="absolute top-5 right-6 chip bg-rose-500 text-white text-sm">-{desc}% OFF</span>}
          <div className="text-white">
            <span className="chip bg-white/20 text-white border border-white/20 mb-2">{o.categoria}</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold drop-shadow">{o.titulo}</h1>
            <p className="text-white/90 mt-1">{o.destino} · Salidas {o.salida}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <h2 className="font-bold text-navy-900 mb-3">Sobre este viaje</h2>
              <p className="text-slate-600 text-sm leading-relaxed">Disfrutá de {o.noches} noches en {o.hotel} con régimen {o.regimen}. Una experiencia pensada para que solo te preocupes por disfrutar. Incluye traslados, asistencia al viajero y la mejor asesoría de {AGENCY.name}.</p>
              <div className="grid grid-cols-3 gap-3 mt-5">
                {[{ i: "clock", l: "Duración", v: `${o.noches} noches` }, { i: "bed", l: "Régimen", v: o.regimen }, { i: "pin", l: "Destino", v: o.destino }].map((s) => (
                  <div key={s.l} className="rounded-xl bg-slate-50 p-3 text-center"><Icon name={s.i} className="w-5 h-5 text-navy-600 mx-auto" /><div className="text-[10px] text-slate-400 uppercase mt-1">{s.l}</div><div className="text-sm font-semibold text-navy-800">{s.v}</div></div>
                ))}
              </div>
            </div>
            <div className="card p-6">
              <h2 className="font-bold text-navy-900 mb-3 flex items-center gap-2"><Icon name="checkCircle" className="w-5 h-5 text-emerald-500" />Qué incluye</h2>
              <ul className="grid sm:grid-cols-2 gap-2">
                {incluye.map((s) => <li key={s} className="flex items-start gap-2 text-sm text-slate-600"><Icon name="check" className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />{s}</li>)}
              </ul>
            </div>
          </div>

          {/* Sidebar precio */}
          <div>
            <div className="card p-6 lg:sticky lg:top-20">
              <div className="text-xs text-slate-400">Precio final por persona</div>
              <div className="flex items-end gap-2 mt-1">
                <span className="text-3xl font-extrabold text-navy-900">{fmtUSD(o.precio)}</span>
                {o.precioAnterior > o.precio && <span className="text-sm text-slate-400 line-through mb-1.5">{fmtUSD(o.precioAnterior)}</span>}
              </div>
              <div className="chip bg-gold-50 text-gold-700 border border-gold-100 mt-3">Hasta 12 cuotas sin interés</div>
              <button onClick={() => setConsulta(true)} className="btn-gold w-full mt-5 py-3"><Icon name="send" className="w-4 h-4" />Consultar ahora</button>
              <a href="#" onClick={(e) => { e.preventDefault(); setConsulta(true); }} className="btn bg-emerald-500 text-white hover:bg-emerald-600 w-full mt-2 py-3"><Icon name="whatsapp" className="w-4 h-4" />WhatsApp</a>
              <p className="text-[11px] text-slate-400 text-center mt-3">Precio sujeto a disponibilidad. Tasas incluidas.</p>
            </div>
          </div>
        </div>

        {/* Otras ofertas */}
        <div className="mt-10">
          <h2 className="font-bold text-navy-900 mb-4">Otras ofertas que te pueden interesar</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {otras.map((x) => (
              <Link key={x.id} href={`/ofertas-publicas/${x.id}`} className="card card-hover overflow-hidden">
                <div className={`h-28 bg-gradient-to-br ${x.img} flex items-end p-3`}><span className="text-white font-semibold drop-shadow">{x.titulo}</span></div>
                <div className="p-3"><div className="text-lg font-bold text-navy-900">{fmtUSD(x.precio)}</div><div className="text-xs text-slate-400">{x.noches} noches · {x.regimen}</div></div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Modal open={consulta} onClose={() => { setConsulta(false); setEnviado(false); }} title={enviado ? "¡Consulta enviada!" : "Consultar esta oferta"} subtitle={enviado ? "" : o.titulo}
        footer={enviado ? <button onClick={() => { setConsulta(false); setEnviado(false); }} className="btn-primary w-full">Cerrar</button> : <><button onClick={() => setConsulta(false)} className="btn-outline">Cancelar</button><button onClick={() => setEnviado(true)} className="btn-gold"><Icon name="send" className="w-4 h-4" />Enviar</button></>}>
        {enviado ? (
          <div className="text-center py-6"><div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto"><Icon name="checkCircle" className="w-8 h-8" /></div><p className="text-navy-800 font-semibold mt-4">¡Gracias!</p><p className="text-sm text-slate-500 mt-1">Un asesor te contactará a la brevedad.</p></div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3"><div><label className="label">Nombre</label><input className="input" /></div><div><label className="label">Teléfono</label><input className="input" /></div></div>
            <div><label className="label">Email</label><input className="input" /></div>
            <div><label className="label">Mensaje</label><textarea rows={2} className="input" defaultValue={`Me interesa la oferta de ${o.titulo}.`} /></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
