"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import { PageHeader } from "@/components/ui";
import { fmtUSD } from "@/lib/data";

const GRADIENTES = ["from-sky2-400 to-cyan-300", "from-amber-400 to-orange-300", "from-violet-400 to-indigo-300", "from-teal-400 to-emerald-300", "from-rose-400 to-pink-300", "from-gold-400 to-amber-300"];

export default function NuevaOferta() {
  const router = useRouter();
  const [form, setForm] = useState({ titulo: "Punta Cana All Inclusive", destino: "Punta Cana", categoria: "Caribe", precio: 1290, precioAnterior: 1590, noches: 7, regimen: "All Inclusive", hotel: "Riu Palace Bavaro 5★", salida: "Septiembre 2025", emoji: "🏝️", destacada: true });
  const [grad, setGrad] = useState(GRADIENTES[0]);
  const [toast, setToast] = useState(null);
  const set = (k, v) => setForm({ ...form, [k]: v });

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Nueva oferta"
        subtitle="Creá un paquete turístico para tu vidriera digital"
        breadcrumbs={[{ label: "Ofertas", href: "/ofertas" }, { label: "Nueva" }]}
      />

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Form */}
        <div className="card p-5 space-y-4">
          <h3 className="font-bold text-navy-900">Datos de la oferta</h3>
          <div><label className="label">Título</label><input className="input" value={form.titulo} onChange={(e) => set("titulo", e.target.value)} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Destino</label><input className="input" value={form.destino} onChange={(e) => set("destino", e.target.value)} /></div>
            <div><label className="label">Categoría</label><select className="input" value={form.categoria} onChange={(e) => set("categoria", e.target.value)}><option>Caribe</option><option>Brasil</option><option>Europa</option><option>Nacionales</option><option>Escapadas</option><option>Último momento</option></select></div>
            <div><label className="label">Precio (USD)</label><input type="number" className="input" value={form.precio} onChange={(e) => set("precio", Number(e.target.value))} /></div>
            <div><label className="label">Precio anterior (USD)</label><input type="number" className="input" value={form.precioAnterior} onChange={(e) => set("precioAnterior", Number(e.target.value))} /></div>
            <div><label className="label">Noches</label><input type="number" className="input" value={form.noches} onChange={(e) => set("noches", Number(e.target.value))} /></div>
            <div><label className="label">Régimen</label><select className="input" value={form.regimen} onChange={(e) => set("regimen", e.target.value)}><option>All Inclusive</option><option>Media pensión</option><option>Desayuno</option><option>Solo alojamiento</option></select></div>
            <div><label className="label">Hotel</label><input className="input" value={form.hotel} onChange={(e) => set("hotel", e.target.value)} /></div>
            <div><label className="label">Salida</label><input className="input" value={form.salida} onChange={(e) => set("salida", e.target.value)} /></div>
            <div><label className="label">Emoji</label><input className="input" value={form.emoji} onChange={(e) => set("emoji", e.target.value)} /></div>
          </div>
          <div>
            <label className="label">Imagen de portada (mockeada)</label>
            <div className="flex gap-2 flex-wrap">
              {GRADIENTES.map((g) => (
                <button key={g} onClick={() => setGrad(g)} className={`w-12 h-12 rounded-xl bg-gradient-to-br ${g} ${grad === g ? "ring-2 ring-navy-700 ring-offset-2" : ""}`} />
              ))}
              <button className="w-12 h-12 rounded-xl border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400"><Icon name="plus" className="w-4 h-4" /></button>
            </div>
          </div>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" checked={form.destacada} onChange={(e) => set("destacada", e.target.checked)} className="w-4 h-4 rounded accent-gold-500" />
            <span className="text-sm text-navy-700">Destacar en la vidriera</span>
          </label>
        </div>

        {/* Preview */}
        <div>
          <div className="text-xs font-semibold text-slate-400 uppercase mb-2">Vista previa en vidriera</div>
          <div className="card overflow-hidden max-w-sm">
            <div className={`h-36 bg-gradient-to-br ${grad} relative flex items-end p-4`}>
              <span className="absolute top-3 left-3 text-4xl">{form.emoji}</span>
              {form.destacada && <span className="absolute top-3 right-3 chip bg-gold-400 text-navy-900"><Icon name="fire" className="w-3 h-3" />Destacada</span>}
              <div className="text-white"><div className="font-bold text-lg drop-shadow">{form.titulo}</div><div className="text-xs text-white/80">{form.regimen} · {form.noches} noches</div></div>
            </div>
            <div className="p-4">
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-navy-900">{fmtUSD(form.precio)}</span>
                {form.precioAnterior > form.precio && <span className="text-sm text-slate-400 line-through mb-1">{fmtUSD(form.precioAnterior)}</span>}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">{form.hotel} · {form.salida}</div>
              <button className="btn-gold w-full mt-3">Consultar</button>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={() => router.push("/ofertas")} className="btn-outline">Cancelar</button>
            <button onClick={() => { setToast("Oferta publicada en la vidriera"); setTimeout(() => router.push("/ofertas"), 900); }} className="btn-gold flex-1"><Icon name="tag" className="w-4 h-4" />Publicar oferta</button>
          </div>
        </div>
      </div>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in"><Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
