"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Icon from "@/components/Icon";
import Modal from "@/components/Modal";
import { PageHeader, Badge } from "@/components/ui";
import { fmtUSD, CLIENTES } from "@/lib/data";

const INICIAL = [
  { id: 1, destino: "Río de Janeiro", emoji: "🌅", noches: 4, hotel: "Windsor Copacabana", habitacion: "Doble Vista Mar", regimen: "Desayuno", costo: 980, margen: 20, obs: "Vuelo de llegada incluido" },
  { id: 2, destino: "Búzios", emoji: "⛵", noches: 3, hotel: "Insólito Boutique", habitacion: "Suite Jardín", regimen: "Media pensión", costo: 760, margen: 22, obs: "Transfer terrestre desde Río" },
  { id: 3, destino: "Angra dos Reis", emoji: "🐠", noches: 2, hotel: "Pestana Angra", habitacion: "Bungalow", regimen: "Desayuno", costo: 640, margen: 18, obs: "Paseo en lancha por las islas" },
];

export default function Multidestino() {
  const router = useRouter();
  const [destinos, setDestinos] = useState(INICIAL);
  const [showAdd, setShowAdd] = useState(false);
  const [pax, setPax] = useState(2);
  const [form, setForm] = useState({ destino: "", noches: 3, hotel: "", habitacion: "", regimen: "Desayuno", costo: "" });
  const [toast, setToast] = useState(null);
  const flash = (m) => { setToast(m); setTimeout(() => setToast(null), 2200); };

  const totalNoches = destinos.reduce((s, d) => s + d.noches, 0);
  const totalCosto = destinos.reduce((s, d) => s + d.costo + (d.costo * d.margen) / 100, 0);
  const porPersona = totalCosto;
  const totalGeneral = totalCosto * pax;

  const add = () => {
    if (!form.destino || !form.costo) return;
    setDestinos([...destinos, { ...form, id: Date.now(), emoji: "📍", costo: Number(form.costo), margen: 20, obs: "" }]);
    setForm({ destino: "", noches: 3, hotel: "", habitacion: "", regimen: "Desayuno", costo: "" });
    setShowAdd(false);
    flash("Destino agregado al itinerario");
  };
  const remove = (id) => setDestinos(destinos.filter((d) => d.id !== id));

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Cotización Multidestino"
        subtitle="Armá un viaje combinando varios destinos en un solo itinerario"
        breadcrumbs={[{ label: "Cotizador", href: "/cotizador" }, { label: "Multidestino" }]}
        actions={<button onClick={() => setShowAdd(true)} className="btn-gold"><Icon name="plus" className="w-4 h-4" strokeWidth={2.4} />Agregar destino</button>}
      />

      {/* Datos */}
      <div className="card p-5 mb-4 grid sm:grid-cols-4 gap-4">
        <div><label className="label">Cliente</label><select className="input">{CLIENTES.map((c) => <option key={c.id}>{c.nombre}</option>)}</select></div>
        <div><label className="label">Tipo de viaje</label><select className="input"><option>Multidestino Brasil</option><option>Luna de miel</option><option>Aventura</option></select></div>
        <div><label className="label">Pasajeros</label><input type="number" value={pax} onChange={(e) => setPax(Number(e.target.value))} className="input" /></div>
        <div><label className="label">Fecha de salida</label><input type="date" className="input" /></div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Timeline */}
        <div className="lg:col-span-2">
          <div className="card p-5">
            <h3 className="font-bold text-navy-900 mb-4 flex items-center gap-2"><Icon name="compass" className="w-5 h-5 text-violet-500" />Timeline del viaje</h3>
            <div className="relative">
              {destinos.map((d, i) => (
                <div key={d.id} className="flex gap-4 pb-5 relative">
                  {i < destinos.length - 1 && <div className="absolute left-[18px] top-10 bottom-0 w-0.5 bg-gradient-to-b from-violet-300 to-slate-100" />}
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-violet-600 text-white flex items-center justify-center text-sm font-bold shrink-0 z-10 shadow-sm">{i + 1}</div>
                  <div className="flex-1 card p-4 border-slate-200">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{d.emoji}</span>
                        <div>
                          <div className="font-semibold text-navy-900">{d.destino}</div>
                          <div className="text-xs text-slate-400">{d.noches} noches · {d.regimen}</div>
                        </div>
                      </div>
                      <button onClick={() => remove(d.id)} className="text-slate-300 hover:text-rose-500"><Icon name="trash" className="w-4 h-4" /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                      <div><span className="text-xs text-slate-400 block">Hotel</span><span className="text-navy-700">{d.hotel}</span></div>
                      <div><span className="text-xs text-slate-400 block">Habitación</span><span className="text-navy-700">{d.habitacion}</span></div>
                    </div>
                    {d.obs && <div className="text-xs text-slate-500 mt-2 flex items-center gap-1.5"><Icon name="note" className="w-3.5 h-3.5 text-slate-300" />{d.obs}</div>}
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50">
                      <span className="text-xs text-slate-400">Costo + margen {d.margen}%</span>
                      <span className="text-sm font-semibold text-navy-800">{fmtUSD(d.costo + (d.costo * d.margen) / 100)}</span>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={() => setShowAdd(true)} className="flex items-center gap-3 w-full">
                <div className="w-9 h-9 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400"><Icon name="plus" className="w-4 h-4" /></div>
                <span className="text-sm text-slate-400">Agregar otro destino al recorrido</span>
              </button>
            </div>
          </div>
        </div>

        {/* Resumen */}
        <div className="space-y-4">
          <div className="card p-5 lg:sticky lg:top-20">
            <h3 className="font-bold text-navy-900 mb-4">Resumen del viaje</h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-xl bg-slate-50 p-3 text-center"><div className="text-xl font-bold text-navy-900">{destinos.length}</div><div className="text-[10px] text-slate-400 uppercase">Destinos</div></div>
              <div className="rounded-xl bg-slate-50 p-3 text-center"><div className="text-xl font-bold text-navy-900">{totalNoches}</div><div className="text-[10px] text-slate-400 uppercase">Noches</div></div>
            </div>
            <div className="space-y-2 text-sm border-t border-slate-100 pt-3">
              {destinos.map((d) => (
                <div key={d.id} className="flex justify-between text-slate-500"><span>{d.emoji} {d.destino}</span><span className="font-medium text-navy-700">{fmtUSD(d.costo + (d.costo * d.margen) / 100)}</span></div>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-gradient-to-br from-violet-600 to-violet-700 p-4 text-white">
              <div className="flex justify-between"><span className="text-sm text-violet-100">Total por persona</span><span className="font-bold">{fmtUSD(porPersona)}</span></div>
              <div className="flex justify-between mt-1"><span className="text-sm text-violet-100">Total general ({pax} pax)</span><span className="text-lg font-bold">{fmtUSD(totalGeneral)}</span></div>
            </div>
            <button onClick={() => { flash("Propuesta final generada"); setTimeout(() => router.push("/propuestas/PRO-2094"), 800); }} className="btn-gold w-full mt-4"><Icon name="doc" className="w-4 h-4" />Generar propuesta final</button>
            <Link href="/cotizador/nueva" className="btn-outline w-full mt-2"><Icon name="calculator" className="w-4 h-4" />Detallar servicios</Link>
          </div>
        </div>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Agregar destino"
        footer={<><button onClick={() => setShowAdd(false)} className="btn-outline">Cancelar</button><button onClick={add} className="btn-primary">Agregar al itinerario</button></>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Destino</label><input value={form.destino} onChange={(e) => setForm({ ...form, destino: e.target.value })} className="input" placeholder="Ej: Punta Cana" /></div>
          <div><label className="label">Noches</label><input type="number" value={form.noches} onChange={(e) => setForm({ ...form, noches: Number(e.target.value) })} className="input" /></div>
          <div><label className="label">Régimen</label><select value={form.regimen} onChange={(e) => setForm({ ...form, regimen: e.target.value })} className="input"><option>Desayuno</option><option>Media pensión</option><option>All Inclusive</option><option>Solo alojamiento</option></select></div>
          <div><label className="label">Hotel</label><input value={form.hotel} onChange={(e) => setForm({ ...form, hotel: e.target.value })} className="input" /></div>
          <div><label className="label">Habitación</label><input value={form.habitacion} onChange={(e) => setForm({ ...form, habitacion: e.target.value })} className="input" /></div>
          <div className="col-span-2"><label className="label">Costo por persona (USD)</label><input type="number" value={form.costo} onChange={(e) => setForm({ ...form, costo: e.target.value })} className="input" /></div>
        </div>
      </Modal>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in"><Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
