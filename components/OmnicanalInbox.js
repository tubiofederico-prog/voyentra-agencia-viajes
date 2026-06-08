"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Icon from "./Icon";
import Modal from "./Modal";
import { Avatar, Badge } from "./ui";
import {
  CONVERSACIONES, ESTADOS_CONVERSACION, CANALES, getCliente, VENDEDORES, DESTINOS,
} from "@/lib/data";

const FILTROS_CANAL = ["Todos", "WhatsApp", "Instagram", "Facebook", "Web"];
const FILTROS_ESTADO = [
  { key: "todos", label: "Todas" },
  { key: "nuevo", label: "Nuevas" },
  { key: "ia", label: "IA" },
  { key: "vendedor", label: "Vendedor" },
  { key: "cerrado", label: "Cerradas" },
];

export default function OmnicanalInbox({ initialId, onlyClosed = false }) {
  const router = useRouter();
  const base = onlyClosed ? CONVERSACIONES.filter((c) => c.estado === "cerrado") : CONVERSACIONES;
  const [activeId, setActiveId] = useState(initialId || base[0]?.id);
  const [canal, setCanal] = useState("Todos");
  const [estado, setEstado] = useState("todos");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [showOportunidad, setShowOportunidad] = useState(false);
  const [showHistorial, setShowHistorial] = useState(false);
  const [iaTyping, setIaTyping] = useState(false);
  const [toast, setToast] = useState(null);

  const filtered = base.filter((c) => {
    if (canal !== "Todos" && c.canal !== canal) return false;
    if (estado !== "todos" && c.estado !== estado) return false;
    if (query && !c.cliente.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const active = CONVERSACIONES.find((c) => c.id === activeId) || filtered[0];
  const cliente = active ? getCliente(active.clienteId) : null;
  const [mensajes, setMensajes] = useState(active?.mensajes || []);

  // Re-sync messages when active changes
  const selectConv = (id) => {
    setActiveId(id);
    const c = CONVERSACIONES.find((x) => x.id === id);
    setMensajes(c?.mensajes || []);
  };

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const enviar = (de = "vendedor", texto) => {
    const t = texto ?? draft;
    if (!t.trim()) return;
    setMensajes((m) => [...m, { de, texto: t, hora: "ahora", autor: de === "vendedor" ? "Lucía Méndez" : undefined }]);
    setDraft("");
  };

  const responderIA = () => {
    setIaTyping(true);
    setTimeout(() => {
      setIaTyping(false);
      setMensajes((m) => [
        ...m,
        { de: "ia", texto: "¡Genial! Con esos datos te preparo 3 opciones (económica, estándar y premium) y te las envío en unos minutos. ¿Tenés alguna preferencia de hotel o aerolínea? ✈️", hora: "ahora" },
      ]);
    }, 1400);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr_300px] gap-0 card overflow-hidden h-[calc(100vh-180px)] min-h-[560px]">
      {/* LISTA */}
      <div className="border-r border-slate-100 flex flex-col min-h-0">
        <div className="p-3 border-b border-slate-100 space-y-2.5">
          <div className="relative">
            <Icon name="search" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar conversación…" className="input pl-9 py-2 text-sm" />
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {FILTROS_ESTADO.map((f) => (
              <button key={f.key} onClick={() => setEstado(f.key)} className={`chip whitespace-nowrap border ${estado === f.key ? "bg-navy-800 text-white border-navy-800" : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"}`}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex gap-1.5 overflow-x-auto">
            {FILTROS_CANAL.map((c) => (
              <button key={c} onClick={() => setCanal(c)} className={`text-xs px-2.5 py-1 rounded-lg whitespace-nowrap transition-colors ${canal === c ? "bg-sky2-50 text-sky2-700 font-medium" : "text-slate-400 hover:text-slate-600"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 && (
            <div className="p-8 text-center text-sm text-slate-400">Sin conversaciones para este filtro.</div>
          )}
          {filtered.map((c) => {
            const ch = CANALES[c.canal];
            const st = ESTADOS_CONVERSACION[c.estado];
            return (
              <button key={c.id} onClick={() => selectConv(c.id)} className={`w-full text-left p-3 flex gap-3 border-b border-slate-50 transition-colors ${active?.id === c.id ? "bg-sky2-50/50" : "hover:bg-slate-50"}`}>
                <div className="relative shrink-0">
                  <Avatar initials={c.iniciales} color="bg-navy-700" size="w-10 h-10" />
                  <span className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full ${ch.bg} flex items-center justify-center ring-2 ring-white`}>
                    <Icon name={ch.icon} className={`w-2.5 h-2.5 ${ch.color}`} />
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-navy-800 truncate">{c.cliente}</span>
                    <span className="text-[10px] text-slate-400 shrink-0">{c.hora}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{c.ultimoMensaje}</p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                    <span className="text-[10px] text-slate-400">{st.label}</span>
                    {c.noLeidos > 0 && <span className="ml-auto text-[10px] font-bold bg-emerald-500 text-white rounded-full px-1.5">{c.noLeidos}</span>}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* CHAT */}
      {active ? (
        <div className="flex flex-col min-h-0 bg-slate-50/30">
          <div className="p-3.5 border-b border-slate-100 bg-white flex items-center gap-3">
            <Avatar initials={active.iniciales} color="bg-navy-700" />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-navy-900">{active.cliente}</div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Icon name={CANALES[active.canal].icon} className={`w-3.5 h-3.5 ${CANALES[active.canal].color}`} />
                {active.canal} · {active.destino}
              </div>
            </div>
            <Badge className={ESTADOS_CONVERSACION[active.estado].clase} dot={ESTADOS_CONVERSACION[active.estado].dot}>
              {ESTADOS_CONVERSACION[active.estado].label}
            </Badge>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {mensajes.map((m, i) => {
              const mine = m.de === "vendedor" || m.de === "ia";
              return (
                <div key={i} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm shadow-sm ${
                    m.de === "cliente" ? "bg-white text-navy-800 rounded-bl-md border border-slate-100"
                    : m.de === "ia" ? "bg-gradient-to-br from-violet-500 to-violet-600 text-white rounded-br-md"
                    : "bg-navy-800 text-white rounded-br-md"
                  }`}>
                    {m.de === "ia" && <div className="flex items-center gap-1 text-[10px] text-violet-100 mb-1 font-medium"><Icon name="sparkles" className="w-3 h-3" />Asistente IA</div>}
                    {m.de === "vendedor" && m.autor && <div className="text-[10px] text-slate-300 mb-1 font-medium">{m.autor}</div>}
                    <p className="leading-snug">{m.texto}</p>
                    <div className={`text-[10px] mt-1 ${m.de === "cliente" ? "text-slate-400" : "text-white/60"}`}>{m.hora}</div>
                  </div>
                </div>
              );
            })}
            {iaTyping && (
              <div className="flex justify-end">
                <div className="bg-violet-100 text-violet-600 rounded-2xl px-4 py-3 flex gap-1">
                  <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
          </div>

          {/* Acciones */}
          <div className="px-3 pt-2 flex gap-1.5 flex-wrap bg-white border-t border-slate-100">
            <button onClick={responderIA} className="chip bg-violet-50 text-violet-600 border border-violet-100 hover:bg-violet-100"><Icon name="sparkles" className="w-3.5 h-3.5" />Responder con IA</button>
            <button onClick={() => flash("Conversación derivada a vendedor")} className="chip bg-gold-50 text-gold-600 border border-gold-100 hover:bg-gold-100"><Icon name="user" className="w-3.5 h-3.5" />Derivar a vendedor</button>
            <button onClick={() => setShowOportunidad(true)} className="chip bg-sky2-50 text-sky2-700 border border-sky2-100 hover:bg-sky2-100"><Icon name="plus" className="w-3.5 h-3.5" />Crear oportunidad</button>
            <button onClick={() => setShowHistorial(true)} className="chip bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100"><Icon name="clock" className="w-3.5 h-3.5" />Historial</button>
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
            <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && enviar()} placeholder="Escribí un mensaje…" className="input py-2.5" />
            <button onClick={() => enviar()} className="btn-primary px-3 py-2.5 shrink-0"><Icon name="send" className="w-4 h-4" /></button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center text-slate-400 text-sm">Seleccioná una conversación</div>
      )}

      {/* PANEL CLIENTE */}
      {active && cliente && (
        <div className="border-l border-slate-100 hidden lg:flex flex-col min-h-0 overflow-y-auto">
          <div className="p-5 text-center border-b border-slate-100">
            <Avatar initials={cliente.iniciales} color="bg-gradient-to-br from-navy-700 to-navy-800" size="w-16 h-16 mx-auto" text="text-lg" />
            <div className="mt-3 font-bold text-navy-900">{cliente.nombre}</div>
            <div className="text-xs text-slate-400">{cliente.ciudad} · Cliente desde {cliente.desde}</div>
            <Badge className="mt-2 bg-emerald-50 text-emerald-600 border-emerald-200">{cliente.estado}</Badge>
          </div>
          <div className="p-4 space-y-3 text-sm border-b border-slate-100">
            <div className="flex items-center gap-2.5 text-slate-600"><Icon name="phone" className="w-4 h-4 text-slate-400" />{cliente.telefono}</div>
            <div className="flex items-center gap-2.5 text-slate-600"><Icon name="mail" className="w-4 h-4 text-slate-400" />{cliente.email}</div>
            <div className="flex items-center gap-2.5 text-slate-600"><Icon name="pin" className="w-4 h-4 text-slate-400" />{cliente.ultimoDestino}</div>
          </div>
          <div className="p-4 grid grid-cols-2 gap-3 border-b border-slate-100">
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <div className="text-lg font-bold text-navy-900">{cliente.cotizaciones}</div>
              <div className="text-[10px] text-slate-400 uppercase">Cotizaciones</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <div className="text-lg font-bold text-emerald-600">USD {cliente.totalComprado.toLocaleString()}</div>
              <div className="text-[10px] text-slate-400 uppercase">Comprado</div>
            </div>
          </div>
          <div className="p-4 border-b border-slate-100">
            <div className="text-xs font-semibold text-slate-400 uppercase mb-2">Notas</div>
            <p className="text-xs text-slate-600 leading-relaxed">{cliente.notas}</p>
          </div>
          <div className="p-4 mt-auto space-y-2">
            <button onClick={() => setShowOportunidad(true)} className="btn-primary w-full"><Icon name="plus" className="w-4 h-4" />Crear oportunidad</button>
            <Link href={`/clientes/${cliente.id}`} className="btn-outline w-full"><Icon name="user" className="w-4 h-4" />Ver ficha completa</Link>
          </div>
        </div>
      )}

      {/* Modal crear oportunidad */}
      <Modal
        open={showOportunidad}
        onClose={() => setShowOportunidad(false)}
        title="Crear oportunidad"
        subtitle={`Desde la conversación con ${active?.cliente}`}
        footer={
          <>
            <button onClick={() => setShowOportunidad(false)} className="btn-outline">Cancelar</button>
            <button onClick={() => { setShowOportunidad(false); flash("Oportunidad creada y agregada al CRM"); router.push("/crm"); }} className="btn-primary">Crear y ver en CRM</button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="rounded-xl bg-sky2-50/60 border border-sky2-100 p-3 flex items-start gap-2.5">
            <Icon name="sparkles" className="w-4 h-4 text-sky2-600 mt-0.5" />
            <p className="text-xs text-sky2-800">La IA precargó estos datos a partir de la conversación. Revisalos antes de crear.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Cliente</label><input defaultValue={active?.cliente} className="input" /></div>
            <div><label className="label">Canal</label><input defaultValue={active?.canal} className="input" readOnly /></div>
            <div><label className="label">Destino solicitado</label>
              <select defaultValue={active?.destino} className="input">{DESTINOS.map((d) => <option key={d.id}>{d.nombre}</option>)}</select>
            </div>
            <div><label className="label">Pasajeros</label><input type="number" defaultValue={2} className="input" /></div>
            <div><label className="label">Fecha estimada</label><input type="date" className="input" /></div>
            <div><label className="label">Monto estimado (USD)</label><input type="number" defaultValue={3000} className="input" /></div>
            <div className="col-span-2"><label className="label">Vendedor asignado</label>
              <select className="input">{VENDEDORES.map((v) => <option key={v.id}>{v.nombre}</option>)}</select>
            </div>
          </div>
        </div>
      </Modal>

      {/* Modal historial */}
      <Modal open={showHistorial} onClose={() => setShowHistorial(false)} title="Historial del cliente" subtitle={cliente?.nombre} size="max-w-md">
        <div className="space-y-3">
          {[
            { icon: "inbox", color: "text-sky2-600 bg-sky2-50", t: "Primer contacto por " + active?.canal, d: cliente?.desde },
            { icon: "calculator", color: "text-navy-600 bg-navy-50", t: `${cliente?.cotizaciones} cotizaciones generadas`, d: "Histórico" },
            { icon: "checkCircle", color: "text-emerald-600 bg-emerald-50", t: `USD ${cliente?.totalComprado.toLocaleString()} en compras`, d: "Total acumulado" },
            { icon: "pin", color: "text-gold-600 bg-gold-50", t: `Último destino: ${cliente?.ultimoDestino}`, d: "Reciente" },
          ].map((h, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${h.color}`}><Icon name={h.icon} className="w-4 h-4" /></div>
              <div><div className="text-sm font-medium text-navy-800">{h.t}</div><div className="text-xs text-slate-400">{h.d}</div></div>
            </div>
          ))}
        </div>
      </Modal>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in">
          <Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}
        </div>
      )}
    </div>
  );
}
