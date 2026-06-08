"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
import Modal from "./Modal";
import { Badge } from "./ui";
import { CLIENTES, DESTINOS, VENDEDORES, OPORTUNIDADES, fmtUSD, COTIZACION_DEMO } from "@/lib/data";

const SECCIONES = [
  { key: "aereos", label: "Aéreos", icon: "plane", color: "text-sky2-600 bg-sky2-50", fields: ["Descripción", "Clase", "Costo USD"] },
  { key: "hoteles", label: "Hoteles", icon: "bed", color: "text-violet-600 bg-violet-50", fields: ["Hotel", "Habitación", "Costo USD"] },
  { key: "transfers", label: "Transfers", icon: "car", color: "text-emerald-600 bg-emerald-50", fields: ["Descripción", "Tipo", "Costo USD"] },
  { key: "asistencias", label: "Asistencia al viajero", icon: "shield", color: "text-rose-600 bg-rose-50", fields: ["Cobertura", "Días", "Costo USD"] },
  { key: "excursiones", label: "Excursiones", icon: "compass", color: "text-gold-600 bg-gold-50", fields: ["Descripción", "Ciudad", "Costo USD"] },
  { key: "visas", label: "Visas", icon: "doc", color: "text-navy-600 bg-navy-50", fields: ["País", "Tipo", "Costo USD"] },
  { key: "adicionales", label: "Servicios adicionales", icon: "plus", color: "text-slate-600 bg-slate-100", fields: ["Servicio", "Detalle", "Costo USD"] },
];

const SEED = {
  aereos: [{ a: "EZE → MAD · Iberia", b: "Económica", costo: 1180 }, { a: "VCE → EZE · Iberia", b: "Económica", costo: 1240 }],
  hoteles: [{ a: "NH Collection Madrid", b: "Doble Superior", costo: 720 }, { a: "Hotel Artemide Roma", b: "Doble Deluxe", costo: 840 }],
  transfers: [{ a: "Aeropuerto Madrid In/Out", b: "Privado", costo: 90 }],
  asistencias: [{ a: "Universal Plus USD 100.000", b: "12", costo: 96 }],
  excursiones: [{ a: "Tour Vaticano + Coliseo", b: "Roma", costo: 180 }],
  visas: [],
  adicionales: [],
};

export default function QuoteBuilder() {
  const router = useRouter();
  const [secciones, setSecciones] = useState(SEED);
  const [margen, setMargen] = useState(22);
  const [pax, setPax] = useState(2);
  const [addModal, setAddModal] = useState(null);
  const [form, setForm] = useState({ a: "", b: "", costo: "" });
  const [showPreview, setShowPreview] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [toast, setToast] = useState(null);
  const flash = (m) => { setToast(m); setTimeout(() => setToast(null), 2200); };

  const subtotal = Object.values(secciones).flat().reduce((s, r) => s + Number(r.costo || 0), 0);
  const margenMonto = (subtotal * margen) / 100;
  const total = subtotal + margenMonto;
  const porPersona = pax > 0 ? total / pax : total;

  const addRow = () => {
    if (!form.a || !form.costo) return;
    setSecciones((prev) => ({ ...prev, [addModal]: [...prev[addModal], { ...form, costo: Number(form.costo) }] }));
    setForm({ a: "", b: "", costo: "" });
    setAddModal(null);
    flash("Ítem agregado a la cotización");
  };

  const removeRow = (key, i) => setSecciones((prev) => ({ ...prev, [key]: prev[key].filter((_, idx) => idx !== i) }));

  const seccionActiva = SECCIONES.find((s) => s.key === addModal);

  return (
    <div className="grid lg:grid-cols-3 gap-4">
      {/* Form principal */}
      <div className="lg:col-span-2 space-y-4">
        {/* Datos generales */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-navy-50 text-navy-700 flex items-center justify-center"><Icon name="briefcase" className="w-4 h-4" /></div>
            <h3 className="font-bold text-navy-900">Datos de la cotización</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div><label className="label">Cliente</label><select className="input">{CLIENTES.map((c) => <option key={c.id}>{c.nombre}</option>)}</select></div>
            <div><label className="label">Oportunidad vinculada</label><select className="input"><option>— Sin vincular —</option>{OPORTUNIDADES.map((o) => <option key={o.id}>{o.id} · {o.destino}</option>)}</select></div>
            <div><label className="label">Vendedor responsable</label><select className="input">{VENDEDORES.map((v) => <option key={v.id}>{v.nombre}</option>)}</select></div>
            <div><label className="label">Destino principal</label><select className="input">{DESTINOS.map((d) => <option key={d.id}>{d.nombre}</option>)}</select></div>
            <div><label className="label">Tipo de viaje</label><select className="input"><option>Luna de miel</option><option>Familiar</option><option>Pareja</option><option>Grupo</option><option>Corporativo</option><option>Escapada</option></select></div>
            <div><label className="label">Moneda</label><select className="input"><option>USD</option><option>EUR</option><option>ARS</option></select></div>
            <div><label className="label">Fecha de salida</label><input type="date" className="input" /></div>
            <div><label className="label">Fecha de regreso</label><input type="date" className="input" /></div>
            <div><label className="label">Noches</label><input type="number" defaultValue={12} className="input" /></div>
            <div>
              <label className="label">Pasajeros</label>
              <input type="number" value={pax} onChange={(e) => setPax(Number(e.target.value))} className="input" />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Margen comercial · {margen}%</label>
              <input type="range" min={0} max={40} value={margen} onChange={(e) => setMargen(Number(e.target.value))} className="w-full accent-gold-500 mt-2" />
            </div>
          </div>
        </div>

        {/* Secciones de servicios */}
        {SECCIONES.map((sec) => {
          const rows = secciones[sec.key];
          const secTotal = rows.reduce((s, r) => s + Number(r.costo || 0), 0);
          return (
            <div key={sec.key} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${sec.color}`}><Icon name={sec.icon} className="w-4 h-4" /></div>
                  <h3 className="font-semibold text-navy-900">{sec.label}</h3>
                  {rows.length > 0 && <span className="text-xs text-slate-400 bg-slate-100 rounded-full px-2 py-0.5">{rows.length}</span>}
                </div>
                <div className="flex items-center gap-3">
                  {secTotal > 0 && <span className="text-sm font-semibold text-navy-700">{fmtUSD(secTotal)}</span>}
                  <button onClick={() => setAddModal(sec.key)} className="chip bg-navy-50 text-navy-700 hover:bg-navy-100 font-medium"><Icon name="plus" className="w-3.5 h-3.5" />Agregar</button>
                </div>
              </div>
              {rows.length === 0 ? (
                <p className="text-sm text-slate-400 py-2">Sin {sec.label.toLowerCase()} cargados.</p>
              ) : (
                <div className="space-y-2">
                  {rows.map((r, i) => (
                    <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-navy-800 truncate">{r.a}</div>
                        {r.b && <div className="text-xs text-slate-400">{r.b}</div>}
                      </div>
                      <span className="text-sm font-semibold text-navy-700">{fmtUSD(r.costo)}</span>
                      <button onClick={() => removeRow(sec.key, i)} className="text-slate-300 hover:text-rose-500"><Icon name="trash" className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Observaciones */}
        <div className="card p-5">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center"><Icon name="note" className="w-4 h-4" /></div>
            <h3 className="font-semibold text-navy-900">Observaciones</h3>
          </div>
          <textarea rows={3} className="input" defaultValue="Tarifas sujetas a disponibilidad al momento de la reserva. Incluye impuestos aéreos. No incluye gastos personales ni propinas." />
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/cotizador/multidestino" className="btn-outline"><Icon name="compass" className="w-4 h-4" />Agregar destino adicional</Link>
          <button onClick={() => flash("Opción duplicada")} className="btn-outline"><Icon name="copy" className="w-4 h-4" />Duplicar opción</button>
        </div>
      </div>

      {/* Resumen económico (sticky) */}
      <div className="space-y-4">
        <div className="card p-5 lg:sticky lg:top-20">
          <h3 className="font-bold text-navy-900 mb-4 flex items-center gap-2"><Icon name="dollar" className="w-5 h-5 text-emerald-500" />Resumen económico</h3>
          <div className="space-y-2.5 text-sm">
            {SECCIONES.filter((s) => secciones[s.key].length).map((s) => (
              <div key={s.key} className="flex justify-between text-slate-500">
                <span>{s.label}</span>
                <span className="font-medium text-navy-700">{fmtUSD(secciones[s.key].reduce((a, r) => a + Number(r.costo), 0))}</span>
              </div>
            ))}
            <div className="border-t border-slate-100 pt-2.5 flex justify-between">
              <span className="text-slate-600">Subtotal neto</span><span className="font-semibold text-navy-800">{fmtUSD(subtotal)}</span>
            </div>
            <div className="flex justify-between text-gold-600">
              <span>Margen ({margen}%)</span><span className="font-semibold">{fmtUSD(margenMonto)}</span>
            </div>
          </div>
          <div className="mt-4 rounded-xl bg-gradient-to-br from-navy-800 to-navy-900 p-4 text-white">
            <div className="flex justify-between items-end">
              <div>
                <div className="text-xs text-slate-300">Total final</div>
                <div className="text-2xl font-bold">{fmtUSD(total)}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-300">Por persona</div>
                <div className="text-lg font-semibold text-gold-300">{fmtUSD(porPersona)}</div>
              </div>
            </div>
          </div>

          <div className="space-y-2 mt-4">
            <button onClick={() => flash("Precio recalculado")} className="btn-outline w-full"><Icon name="refresh" className="w-4 h-4" />Recalcular precio</button>
            <button onClick={() => setShowPreview(true)} className="btn-outline w-full"><Icon name="eye" className="w-4 h-4" />Vista previa PDF</button>
            <button onClick={() => flash("Borrador guardado")} className="btn-outline w-full"><Icon name="doc" className="w-4 h-4" />Guardar borrador</button>
            <button onClick={() => setShowShare(true)} className="btn-outline w-full"><Icon name="share" className="w-4 h-4" />Compartir link</button>
            <button onClick={() => { flash("Propuesta generada"); setTimeout(() => router.push("/propuestas/PRO-2088"), 800); }} className="btn-gold w-full"><Icon name="doc" className="w-4 h-4" />Generar propuesta</button>
          </div>
        </div>
      </div>

      {/* Modal agregar ítem */}
      <Modal open={!!addModal} onClose={() => setAddModal(null)} title={`Agregar · ${seccionActiva?.label || ""}`}
        footer={<><button onClick={() => setAddModal(null)} className="btn-outline">Cancelar</button><button onClick={addRow} className="btn-primary">Agregar ítem</button></>}>
        {seccionActiva && (
          <div className="space-y-4">
            <div><label className="label">{seccionActiva.fields[0]}</label><input value={form.a} onChange={(e) => setForm({ ...form, a: e.target.value })} className="input" placeholder={seccionActiva.fields[0]} /></div>
            <div><label className="label">{seccionActiva.fields[1]}</label><input value={form.b} onChange={(e) => setForm({ ...form, b: e.target.value })} className="input" placeholder={seccionActiva.fields[1]} /></div>
            <div><label className="label">{seccionActiva.fields[2]}</label><input type="number" value={form.costo} onChange={(e) => setForm({ ...form, costo: e.target.value })} className="input" placeholder="0" /></div>
          </div>
        )}
      </Modal>

      {/* Modal vista previa */}
      <Modal open={showPreview} onClose={() => setShowPreview(false)} title="Vista previa de propuesta" size="max-w-2xl"
        footer={<><button onClick={() => setShowPreview(false)} className="btn-outline">Cerrar</button><Link href="/propuestas/PRO-2088" className="btn-primary">Abrir propuesta completa</Link></>}>
        <div className="rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-br from-navy-800 to-navy-900 text-white p-6">
            <div className="text-gold-300 text-xs uppercase tracking-widest">Voyentra Travel</div>
            <div className="text-2xl font-bold mt-1">Europa Clásica · 3 Capitales</div>
            <div className="text-slate-300 text-sm mt-1">Madrid · Roma · Venecia · 12 noches · 2 pasajeros</div>
          </div>
          <div className="p-6 space-y-3">
            <div className="flex justify-between text-sm"><span className="text-slate-500">Total del paquete</span><span className="font-bold text-navy-900">{fmtUSD(total)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-500">Por persona</span><span className="font-semibold text-gold-600">{fmtUSD(porPersona)}</span></div>
            <p className="text-xs text-slate-400 pt-2 border-t border-slate-100">Vista previa simplificada. La propuesta final incluye itinerario completo, fotos y condiciones.</p>
          </div>
        </div>
      </Modal>

      {/* Modal compartir */}
      <Modal open={showShare} onClose={() => setShowShare(false)} title="Compartir cotización"
        footer={<button onClick={() => setShowShare(false)} className="btn-primary">Listo</button>}>
        <div className="space-y-3">
          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <Icon name="link" className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-600 flex-1 truncate">voyentra.com/p/PRO-2088</span>
            <button onClick={() => flash("Link copiado")} className="chip bg-navy-800 text-white">Copiar</button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => flash("Abriendo WhatsApp…")} className="btn-outline"><Icon name="whatsapp" className="w-4 h-4 text-emerald-500" />WhatsApp</button>
            <button onClick={() => flash("Abriendo email…")} className="btn-outline"><Icon name="mail" className="w-4 h-4" />Email</button>
          </div>
        </div>
      </Modal>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in">
          <Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}
        </div>
      )}
    </div>
  );
}
