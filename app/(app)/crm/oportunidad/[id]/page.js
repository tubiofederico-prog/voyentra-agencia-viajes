"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import Modal from "@/components/Modal";
import { PageHeader, Badge, Avatar } from "@/components/ui";
import {
  getOportunidad, getVendedor, getCliente, ETAPAS, fmtUSD, PRIORIDADES, CANALES, DESTINOS, VENDEDORES, TAREAS_SEGUIMIENTO,
} from "@/lib/data";

const ACTIVIDAD = [
  { icon: "inbox", color: "text-sky2-600 bg-sky2-50", t: "Lead ingresó por WhatsApp", d: "Hace 3 días · 10:30", autor: "Sistema" },
  { icon: "sparkles", color: "text-violet-600 bg-violet-50", t: "IA recopiló datos del pasajero", d: "Hace 3 días · 10:42", autor: "Asistente IA" },
  { icon: "user", color: "text-gold-600 bg-gold-50", t: "Derivado a Sofía Bianchi", d: "Hace 3 días · 11:05", autor: "Lucía Méndez" },
  { icon: "phone", color: "text-emerald-600 bg-emerald-50", t: "Llamada de seguimiento realizada", d: "Hace 2 días · 15:20", autor: "Sofía Bianchi" },
  { icon: "calculator", color: "text-navy-600 bg-navy-50", t: "Cotización COT-1042 generada", d: "Hace 1 día · 09:10", autor: "Sofía Bianchi" },
];

export default function OportunidadDetalle({ params }) {
  const { id } = params;
  const router = useRouter();
  const o = getOportunidad(id);
  const [tab, setTab] = useState("actividad");
  const [showEtapa, setShowEtapa] = useState(false);
  const [showVendedor, setShowVendedor] = useState(false);
  const [etapa, setEtapa] = useState(o?.etapa);
  const [nota, setNota] = useState("");
  const [notas, setNotas] = useState([
    { autor: "Sofía Bianchi", txt: "Cliente muy interesado en all inclusive. Confirmar disponibilidad de vuelo directo.", fecha: "Hace 2 días" },
    { autor: "Lucía Méndez", txt: "Prioridad alta, viaja en familia y es referida de Camila Fernández.", fecha: "Hace 3 días" },
  ]);
  const [toast, setToast] = useState(null);
  const flash = (m) => { setToast(m); setTimeout(() => setToast(null), 2200); };

  if (!o) {
    return (
      <div className="animate-fade-in">
        <PageHeader title="Oportunidad no encontrada" breadcrumbs={[{ label: "CRM", href: "/crm" }, { label: id }]} />
        <Link href="/crm" className="btn-primary">Volver al CRM</Link>
      </div>
    );
  }

  const v = getVendedor(o.vendedor);
  const cliente = getCliente(o.cliente);
  const et = ETAPAS.find((e) => e.id === etapa);
  const dest = DESTINOS.find((d) => d.nombre === o.destino);

  const tabs = [
    { key: "actividad", label: "Historial de actividad", icon: "clock" },
    { key: "notas", label: "Notas comerciales", icon: "note" },
    { key: "tareas", label: "Tareas de seguimiento", icon: "flag" },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={
          <span className="flex items-center gap-2">{dest?.emoji} {o.clienteNombre}</span>
        }
        subtitle={`${o.destino} · ${o.pax} pasajeros · Viaje estimado ${o.fechaViaje}`}
        breadcrumbs={[{ label: "CRM Comercial", href: "/crm" }, { label: o.clienteNombre }]}
        actions={
          <>
            <button onClick={() => setShowVendedor(true)} className="btn-outline"><Icon name="user" className="w-4 h-4" />Asignar vendedor</button>
            <button onClick={() => setShowEtapa(true)} className="btn-outline"><Icon name="refresh" className="w-4 h-4" />Cambiar etapa</button>
            <Link href="/cotizador/nueva" className="btn-gold"><Icon name="calculator" className="w-4 h-4" />Crear cotización</Link>
          </>
        }
      />

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Main */}
        <div className="lg:col-span-2 space-y-4">
          {/* Resumen */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <Badge className={et.soft}><span className={`w-2 h-2 rounded-full ${et.color}`} />{et.nombre}</Badge>
              <Badge className={PRIORIDADES[o.prioridad].clase}>Prioridad {PRIORIDADES[o.prioridad].label}</Badge>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { l: "Monto estimado", v: fmtUSD(o.monto), c: "text-emerald-600" },
                { l: "Pasajeros", v: o.pax },
                { l: "Canal", v: o.canal },
                { l: "Creada", v: o.creada },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-xs text-slate-400 uppercase tracking-wide">{s.l}</div>
                  <div className={`text-base font-semibold mt-0.5 ${s.c || "text-navy-900"}`}>{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button onClick={() => { setEtapa("vendido"); flash("¡Oportunidad marcada como vendida! 🎉"); }} className="card card-hover p-4 text-center hover:border-emerald-300">
              <Icon name="checkCircle" className="w-6 h-6 text-emerald-500 mx-auto" />
              <span className="text-xs font-medium text-navy-700 mt-2 block">Marcar vendido</span>
            </button>
            <button onClick={() => { setEtapa("perdido"); flash("Oportunidad marcada como perdida"); }} className="card card-hover p-4 text-center hover:border-rose-300">
              <Icon name="x" className="w-6 h-6 text-rose-500 mx-auto" />
              <span className="text-xs font-medium text-navy-700 mt-2 block">Marcar perdido</span>
            </button>
            <Link href="/propuestas" className="card card-hover p-4 text-center hover:border-violet-300">
              <Icon name="doc" className="w-6 h-6 text-violet-500 mx-auto" />
              <span className="text-xs font-medium text-navy-700 mt-2 block">Ver propuesta</span>
            </Link>
            <Link href={`/clientes/${cliente?.id}`} className="card card-hover p-4 text-center hover:border-sky2-300">
              <Icon name="user" className="w-6 h-6 text-sky2-500 mx-auto" />
              <span className="text-xs font-medium text-navy-700 mt-2 block">Ficha cliente</span>
            </Link>
          </div>

          {/* Tabs */}
          <div className="card overflow-hidden">
            <div className="flex border-b border-slate-100">
              {tabs.map((t) => (
                <button key={t.key} onClick={() => setTab(t.key)} className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors ${tab === t.key ? "border-navy-800 text-navy-900" : "border-transparent text-slate-400 hover:text-slate-600"}`}>
                  <Icon name={t.icon} className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.label}</span>
                </button>
              ))}
            </div>
            <div className="p-5">
              {tab === "actividad" && (
                <div className="space-y-1">
                  {ACTIVIDAD.map((a, i) => (
                    <div key={i} className="flex gap-3 pb-4 relative">
                      {i < ACTIVIDAD.length - 1 && <div className="absolute left-4 top-9 bottom-0 w-px bg-slate-100" />}
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${a.color}`}><Icon name={a.icon} className="w-4 h-4" /></div>
                      <div>
                        <div className="text-sm font-medium text-navy-800">{a.t}</div>
                        <div className="text-xs text-slate-400">{a.d} · {a.autor}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {tab === "notas" && (
                <div>
                  <div className="flex gap-2 mb-4">
                    <input value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Agregar una nota comercial…" className="input" />
                    <button onClick={() => { if (nota.trim()) { setNotas([{ autor: "Lucía Méndez", txt: nota, fecha: "Ahora" }, ...notas]); setNota(""); } }} className="btn-primary px-3"><Icon name="plus" className="w-4 h-4" /></button>
                  </div>
                  <div className="space-y-3">
                    {notas.map((n, i) => (
                      <div key={i} className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold text-navy-800">{n.autor}</span>
                          <span className="text-xs text-slate-400">{n.fecha}</span>
                        </div>
                        <p className="text-sm text-slate-600 leading-snug">{n.txt}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {tab === "tareas" && (
                <div className="space-y-2.5">
                  {TAREAS_SEGUIMIENTO.map((t) => (
                    <label key={t.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                      <input type="checkbox" defaultChecked={t.hecha} className="w-4 h-4 rounded accent-navy-700" />
                      <div className="flex-1">
                        <div className={`text-sm ${t.hecha ? "line-through text-slate-400" : "text-navy-800"}`}>{t.texto}</div>
                        <div className="text-xs text-slate-400">Vence: {t.vence}</div>
                      </div>
                      <Badge className={PRIORIDADES[t.prioridad].clase + " !text-[10px]"}>{PRIORIDADES[t.prioridad].label}</Badge>
                    </label>
                  ))}
                  <button className="btn-outline w-full mt-2"><Icon name="plus" className="w-4 h-4" />Nueva tarea</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar cliente */}
        <div className="space-y-4">
          <div className="card p-5">
            <div className="text-xs font-semibold text-slate-400 uppercase mb-3">Cliente</div>
            <Link href={`/clientes/${cliente?.id}`} className="flex items-center gap-3 group">
              <Avatar initials={cliente?.iniciales} color="bg-navy-700" size="w-11 h-11" />
              <div>
                <div className="text-sm font-semibold text-navy-900 group-hover:text-sky2-700">{cliente?.nombre}</div>
                <div className="text-xs text-slate-400">{cliente?.ciudad}</div>
              </div>
            </Link>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-slate-600"><Icon name="phone" className="w-4 h-4 text-slate-400" />{cliente?.telefono}</div>
              <div className="flex items-center gap-2.5 text-slate-600"><Icon name="mail" className="w-4 h-4 text-slate-400" />{cliente?.email}</div>
            </div>
          </div>

          <div className="card p-5">
            <div className="text-xs font-semibold text-slate-400 uppercase mb-3">Vendedor asignado</div>
            <div className="flex items-center gap-3">
              <Avatar initials={v.iniciales} color={v.color} size="w-11 h-11" />
              <div>
                <div className="text-sm font-semibold text-navy-900">{v.nombre}</div>
                <div className="text-xs text-slate-400">{v.rol} · {v.conversion}% conv.</div>
              </div>
            </div>
            <button onClick={() => setShowVendedor(true)} className="btn-outline w-full mt-4 text-sm">Reasignar</button>
          </div>

          <div className="card p-5 bg-gradient-to-br from-navy-800 to-navy-900 text-white">
            <Icon name="sparkles" className="w-5 h-5 text-gold-300" />
            <div className="text-sm font-semibold mt-2">Sugerencia de IA</div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">El cliente respondió en menos de 1 hora. Es buen momento para enviar la propuesta premium y agendar una llamada de cierre.</p>
            <Link href="/cotizador/multiopcion" className="text-xs font-medium text-gold-300 mt-3 inline-flex items-center gap-1">Armar multiopción <Icon name="arrowRight" className="w-3 h-3" /></Link>
          </div>
        </div>
      </div>

      {/* Modales */}
      <Modal open={showEtapa} onClose={() => setShowEtapa(false)} title="Cambiar etapa" subtitle="Mové la oportunidad en el pipeline"
        footer={<><button onClick={() => setShowEtapa(false)} className="btn-outline">Cancelar</button><button onClick={() => { setShowEtapa(false); flash("Etapa actualizada"); }} className="btn-primary">Guardar</button></>}>
        <div className="space-y-2">
          {ETAPAS.map((e) => (
            <button key={e.id} onClick={() => setEtapa(e.id)} className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-colors ${etapa === e.id ? "border-navy-700 bg-navy-50" : "border-slate-200 hover:bg-slate-50"}`}>
              <span className={`w-3 h-3 rounded-full ${e.color}`} />
              <span className="text-sm font-medium text-navy-800">{e.nombre}</span>
              {etapa === e.id && <Icon name="check" className="w-4 h-4 text-navy-700 ml-auto" />}
            </button>
          ))}
        </div>
      </Modal>

      <Modal open={showVendedor} onClose={() => setShowVendedor(false)} title="Asignar vendedor"
        footer={<><button onClick={() => setShowVendedor(false)} className="btn-outline">Cancelar</button><button onClick={() => { setShowVendedor(false); flash("Vendedor reasignado"); }} className="btn-primary">Asignar</button></>}>
        <div className="space-y-2">
          {VENDEDORES.map((vd) => (
            <button key={vd.id} className="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-navy-300">
              <Avatar initials={vd.iniciales} color={vd.color} />
              <div className="text-left"><div className="text-sm font-medium text-navy-800">{vd.nombre}</div><div className="text-xs text-slate-400">{vd.oportunidades} oportunidades activas</div></div>
            </button>
          ))}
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
