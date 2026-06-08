"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHeader, Badge } from "@/components/ui";
import { fmtUSD, CLIENTES } from "@/lib/data";

const OPCIONES = [
  {
    id: "eco", nombre: "Económica", color: "border-slate-200", header: "bg-slate-50", precio: 2190, recomendada: false,
    hotel: "Hotel 3★ · Standard", vuelo: "Económica · 1 escala", transfer: "Compartido", asistencia: "Básica USD 30.000",
    beneficios: ["Mejor precio del mercado", "Cancelación flexible", "Cuotas sin interés"],
  },
  {
    id: "std", nombre: "Estándar", color: "border-sky2-300 ring-2 ring-sky2-200", header: "bg-sky2-50", precio: 2890, recomendada: true,
    hotel: "Hotel 4★ · Superior", vuelo: "Económica · Directo", transfer: "Privado In/Out", asistencia: "Plus USD 60.000",
    beneficios: ["Mejor relación precio-calidad", "Vuelo directo", "Hotel céntrico 4★", "Late check-out"],
  },
  {
    id: "prm", nombre: "Premium", color: "border-gold-300", header: "bg-gold-50", precio: 3980, recomendada: false,
    hotel: "Hotel 5★ · Deluxe", vuelo: "Premium Economy · Directo", transfer: "Privado VIP", asistencia: "Total USD 150.000",
    beneficios: ["Experiencia full premium", "Hotel 5★ con spa", "Excursiones privadas", "Upgrade garantizado", "Concierge 24h"],
  },
];

const FILAS = [
  { k: "hotel", label: "Hotel", icon: "bed" },
  { k: "vuelo", label: "Vuelo", icon: "plane" },
  { k: "transfer", label: "Transfer", icon: "car" },
  { k: "asistencia", label: "Asistencia", icon: "shield" },
];

export default function Multiopcion() {
  const router = useRouter();
  const [seleccionada, setSeleccionada] = useState("std");
  const [toast, setToast] = useState(null);
  const flash = (m) => { setToast(m); setTimeout(() => setToast(null), 2200); };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Cotización Multiopción"
        subtitle="Presentá económica, estándar y premium para que el cliente elija"
        breadcrumbs={[{ label: "Cotizador", href: "/cotizador" }, { label: "Multiopción" }]}
        actions={
          <>
            <button onClick={() => flash("PDF comparativo generado")} className="btn-outline"><Icon name="download" className="w-4 h-4" />Generar PDF</button>
            <button onClick={() => { flash("Enviando 3 opciones al cliente…"); setTimeout(() => router.push("/propuestas"), 800); }} className="btn-gold"><Icon name="send" className="w-4 h-4" />Enviar todas las opciones</button>
          </>
        }
      />

      <div className="card p-5 mb-4 grid sm:grid-cols-3 gap-4">
        <div><label className="label">Cliente</label><select className="input">{CLIENTES.map((c) => <option key={c.id}>{c.nombre}</option>)}</select></div>
        <div><label className="label">Destino</label><input className="input" defaultValue="Cancún · 7 noches" /></div>
        <div><label className="label">Pasajeros</label><input type="number" defaultValue={2} className="input" /></div>
      </div>

      {/* Comparador */}
      <div className="grid md:grid-cols-3 gap-4">
        {OPCIONES.map((op) => (
          <div key={op.id} className={`card overflow-hidden ${op.color} ${seleccionada === op.id ? "shadow-soft" : ""} transition-all`}>
            <div className={`${op.header} p-5 relative`}>
              {op.recomendada && <Badge className="absolute top-3 right-3 bg-sky2-600 text-white border-sky2-600">★ Recomendada</Badge>}
              <div className="text-sm font-semibold text-slate-500 uppercase tracking-wide">{op.nombre}</div>
              <div className="text-3xl font-bold text-navy-900 mt-2">{fmtUSD(op.precio)}</div>
              <div className="text-xs text-slate-400">por persona</div>
            </div>
            <div className="p-5 space-y-3">
              {FILAS.map((f) => (
                <div key={f.k} className="flex items-start gap-2.5">
                  <Icon name={f.icon} className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase">{f.label}</div>
                    <div className="text-sm text-navy-700">{op[f.k]}</div>
                  </div>
                </div>
              ))}
              <div className="border-t border-slate-100 pt-3">
                <div className="text-[10px] text-slate-400 uppercase mb-2">Beneficios destacados</div>
                <ul className="space-y-1.5">
                  {op.beneficios.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-600"><Icon name="check" className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />{b}</li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => { setSeleccionada(op.id); flash(`Opción ${op.nombre} marcada como recomendada`); }}
                className={`w-full mt-2 ${seleccionada === op.id ? "btn-primary" : "btn-outline"}`}
              >
                {seleccionada === op.id ? <><Icon name="check" className="w-4 h-4" />Seleccionada</> : "Seleccionar opción"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-5 mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky2-50 text-sky2-600 flex items-center justify-center"><Icon name="target" className="w-5 h-5" /></div>
          <div>
            <div className="text-sm font-semibold text-navy-900">Opción recomendada: {OPCIONES.find((o) => o.id === seleccionada)?.nombre}</div>
            <div className="text-xs text-slate-400">El cliente verá esta opción destacada en la propuesta</div>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => flash("Enviando opción recomendada…")} className="btn-outline"><Icon name="star" className="w-4 h-4" />Enviar recomendada</button>
          <Link href="/propuestas/PRO-2090" className="btn-primary"><Icon name="eye" className="w-4 h-4" />Vista previa</Link>
        </div>
      </div>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in"><Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
