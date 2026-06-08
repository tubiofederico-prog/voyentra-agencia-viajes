"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import Modal from "@/components/Modal";
import { PageHeader, Badge, KpiCard } from "@/components/ui";

const PREGUNTAS = [
  "¿Para cuántas personas sería el viaje?",
  "¿Tenés fechas tentativas de salida?",
  "¿Cuántas noches te gustaría quedarte?",
  "¿Preferís un régimen all inclusive?",
  "¿Buscás vuelo directo o con escalas?",
  "¿Cuál es tu presupuesto aproximado?",
];
const DATOS = ["Nombre del pasajero", "Cantidad de pasajeros", "Destino de interés", "Fechas tentativas", "Presupuesto estimado", "Canal de contacto"];
const INTERVENCIONES = [
  { cliente: "Evelyn Rodríguez", canal: "WhatsApp", resultado: "Datos recopilados · Derivada", hora: "Hace 10 min", estado: "ok" },
  { cliente: "Florencia Vega", canal: "Instagram", resultado: "Datos recopilados · En curso", hora: "Hace 25 min", estado: "curso" },
  { cliente: "Sebastián Morales", canal: "WhatsApp", resultado: "Respondida automáticamente", hora: "Hace 1 h", estado: "ok" },
  { cliente: "Consulta anónima", canal: "Web", resultado: "Sin datos · Derivada a humano", hora: "Hace 2 h", estado: "derivada" },
];

export default function IAPage() {
  const [activa, setActiva] = useState(true);
  const [tono, setTono] = useState("Cercano y profesional");
  const [simular, setSimular] = useState(false);
  const [chat, setChat] = useState([{ de: "cliente", txt: "Hola, quiero ir a Punta Cana en septiembre" }]);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState(null);
  const flash = (m) => { setToast(m); setTimeout(() => setToast(null), 2000); };

  const simularRespuesta = () => {
    if (!draft.trim()) {
      setChat((c) => [...c, { de: "ia", txt: "¡Hola! 👋 Con gusto te ayudo con Punta Cana. ¿Para cuántas personas sería el viaje y en qué fechas de septiembre estás pensando?" }]);
      return;
    }
    setChat((c) => [...c, { de: "cliente", txt: draft }, { de: "ia", txt: "¡Perfecto! Tomo nota de esos datos. Te armo una propuesta all inclusive con vuelo directo y te la envío en unos minutos. ✈️" }]);
    setDraft("");
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Inteligencia Artificial"
        subtitle="Configurá tu asistente comercial automático"
        breadcrumbs={[{ label: "Inteligencia Artificial" }]}
        actions={
          <button onClick={() => { setActiva(!activa); flash(activa ? "Asistente IA desactivado" : "Asistente IA activado"); }} className={activa ? "btn bg-rose-50 text-rose-600 px-4 py-2.5 hover:bg-rose-100" : "btn-gold"}>
            <Icon name={activa ? "pause" : "play"} className="w-4 h-4" />{activa ? "Desactivar IA" : "Activar IA"}
          </button>
        }
      />

      {/* Estado */}
      <div className="card p-5 mb-4 bg-gradient-to-br from-navy-800 to-navy-900 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center"><Icon name="bot" className="w-7 h-7 text-white" /></div>
            <div>
              <div className="flex items-center gap-2"><span className="font-bold text-lg">Asistente Voyentra</span>{activa ? <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />Activo</Badge> : <Badge className="bg-rose-500/20 text-rose-300 border-rose-500/30">Inactivo</Badge>}</div>
              <p className="text-sm text-slate-300 mt-0.5">Califica leads, recopila datos y deriva al vendedor adecuado 24/7.</p>
            </div>
          </div>
          <button onClick={() => setSimular(true)} className="btn bg-white/10 text-white px-4 py-2.5 hover:bg-white/15 border border-white/15"><Icon name="sparkles" className="w-4 h-4" />Simular respuesta</button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <KpiCard icon="inbox" label="Conversaciones hoy" value={12} accent="violet" />
        <KpiCard icon="checkCircle" label="Leads calificados" value={9} accent="emerald" />
        <KpiCard icon="user" label="Derivados a vendedor" value={5} accent="gold" />
        <KpiCard icon="clock" label="Tiempo respuesta IA" value="3 seg" accent="sky" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Preguntas */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4"><h3 className="font-bold text-navy-900">Preguntas frecuentes que realiza</h3><button onClick={() => flash("Pregunta agregada")} className="chip bg-navy-50 text-navy-700"><Icon name="plus" className="w-3.5 h-3.5" />Agregar</button></div>
          <div className="space-y-2">
            {PREGUNTAS.map((p, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 group">
                <span className="w-6 h-6 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                <span className="flex-1 text-sm text-slate-600">{p}</span>
                <button className="text-slate-300 hover:text-navy-600 opacity-0 group-hover:opacity-100"><Icon name="edit" className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        </div>

        {/* Datos a recopilar */}
        <div className="card p-5">
          <h3 className="font-bold text-navy-900 mb-4">Datos que debe recopilar</h3>
          <div className="space-y-2">
            {DATOS.map((d) => (
              <label key={d} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-violet-600" />
                <span className="text-sm text-slate-600">{d}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Tono y reglas */}
        <div className="card p-5">
          <h3 className="font-bold text-navy-900 mb-4">Tono de comunicación</h3>
          <div className="space-y-2 mb-5">
            {["Cercano y profesional", "Formal y corporativo", "Amigable y entusiasta"].map((t) => (
              <button key={t} onClick={() => setTono(t)} className={`w-full text-left p-3 rounded-xl border text-sm transition-colors ${tono === t ? "border-violet-400 bg-violet-50 text-violet-800" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                {tono === t && <Icon name="check" className="w-4 h-4 inline mr-2 text-violet-600" />}{t}
              </button>
            ))}
          </div>
          <h3 className="font-bold text-navy-900 mb-3">Reglas de derivación a vendedor</h3>
          <div className="space-y-2 text-sm">
            {["Cuando el lead confirma intención de compra", "Si el presupuesto supera USD 5.000", "Tras recopilar todos los datos requeridos", "Si el cliente lo solicita explícitamente"].map((r) => (
              <div key={r} className="flex items-start gap-2 text-slate-600"><Icon name="arrowRight" className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />{r}</div>
            ))}
          </div>
        </div>

        {/* Automatizaciones + historial */}
        <div className="card p-5">
          <h3 className="font-bold text-navy-900 mb-4">Automatizaciones activas</h3>
          <div className="space-y-2 mb-5">
            {[{ t: "Respuesta instantánea 24/7", on: true }, { t: "Calificación automática de leads", on: true }, { t: "Creación de oportunidad sugerida", on: true }, { t: "Recordatorio de seguimiento", on: false }].map((a) => (
              <div key={a.t} className="flex items-center justify-between p-3 rounded-xl border border-slate-100">
                <span className="text-sm text-slate-600">{a.t}</span>
                <span className={`w-10 h-6 rounded-full flex items-center px-0.5 transition-colors ${a.on ? "bg-emerald-500 justify-end" : "bg-slate-200 justify-start"}`}><span className="w-5 h-5 rounded-full bg-white shadow-sm" /></span>
              </div>
            ))}
          </div>
          <h3 className="font-bold text-navy-900 mb-3">Historial de intervenciones</h3>
          <div className="space-y-2">
            {INTERVENCIONES.map((it, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-100">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${it.estado === "ok" ? "bg-emerald-50 text-emerald-600" : it.estado === "curso" ? "bg-sky2-50 text-sky2-600" : "bg-gold-50 text-gold-600"}`}><Icon name="bot" className="w-4 h-4" /></div>
                <div className="flex-1 min-w-0"><div className="text-sm font-medium text-navy-800 truncate">{it.cliente}</div><div className="text-xs text-slate-400">{it.resultado}</div></div>
                <span className="text-xs text-slate-400">{it.hora}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Simulador */}
      <Modal open={simular} onClose={() => setSimular(false)} title="Simular respuesta de IA" subtitle="Probá cómo responde tu asistente" size="max-w-lg"
        footer={<button onClick={() => setSimular(false)} className="btn-outline w-full">Cerrar</button>}>
        <div className="space-y-3">
          <div className="bg-slate-50 rounded-xl p-3 max-h-72 overflow-y-auto space-y-2">
            {chat.map((m, i) => (
              <div key={i} className={`flex ${m.de === "ia" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${m.de === "ia" ? "bg-gradient-to-br from-violet-500 to-violet-600 text-white rounded-br-md" : "bg-white border border-slate-200 text-navy-800 rounded-bl-md"}`}>
                  {m.de === "ia" && <div className="flex items-center gap-1 text-[10px] text-violet-100 mb-1"><Icon name="sparkles" className="w-3 h-3" />Asistente IA</div>}
                  {m.txt}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && simularRespuesta()} placeholder="Escribí como el cliente…" className="input" />
            <button onClick={simularRespuesta} className="btn-primary px-3"><Icon name="send" className="w-4 h-4" /></button>
          </div>
        </div>
      </Modal>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in"><Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
