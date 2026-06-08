"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Icon from "./Icon";
import Modal from "./Modal";
import { Avatar, Badge } from "./ui";
import {
  OPORTUNIDADES, ETAPAS, getVendedor, fmtUSD, PRIORIDADES, CANALES, DESTINOS, VENDEDORES, CLIENTES,
} from "@/lib/data";

export default function KanbanBoard() {
  const router = useRouter();
  const [items, setItems] = useState(OPORTUNIDADES);
  const [showNueva, setShowNueva] = useState(false);
  const [filtroVendedor, setFiltroVendedor] = useState("todos");
  const [menuCard, setMenuCard] = useState(null);
  const [toast, setToast] = useState(null);

  const flash = (m) => { setToast(m); setTimeout(() => setToast(null), 2200); };

  const move = (id, etapa) => {
    setItems((prev) => prev.map((o) => (o.id === id ? { ...o, etapa } : o)));
    setMenuCard(null);
    flash(`Oportunidad movida a "${ETAPAS.find((e) => e.id === etapa).nombre}"`);
  };

  const visible = items.filter((o) => filtroVendedor === "todos" || o.vendedor === filtroVendedor);

  const totalPipeline = visible.filter((o) => !["perdido"].includes(o.etapa)).reduce((s, o) => s + o.monto, 0);

  return (
    <div>
      {/* Filtros */}
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={() => setFiltroVendedor("todos")} className={`chip border ${filtroVendedor === "todos" ? "bg-navy-800 text-white border-navy-800" : "bg-white text-slate-500 border-slate-200"}`}>
            Todos los vendedores
          </button>
          {VENDEDORES.map((v) => (
            <button key={v.id} onClick={() => setFiltroVendedor(v.id)} className={`chip border ${filtroVendedor === v.id ? "bg-navy-800 text-white border-navy-800" : "bg-white text-slate-500 border-slate-200"}`}>
              <span className={`w-2 h-2 rounded-full ${v.color}`} />{v.nombre.split(" ")[0]}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">Pipeline: {fmtUSD(totalPipeline)}</Badge>
          <button onClick={() => setShowNueva(true)} className="btn-primary"><Icon name="plus" className="w-4 h-4" strokeWidth={2.4} />Nueva oportunidad</button>
        </div>
      </div>

      {/* Board */}
      <div className="flex gap-3 overflow-x-auto pb-4 -mx-1 px-1">
        {ETAPAS.map((etapa) => {
          const cards = visible.filter((o) => o.etapa === etapa.id);
          const total = cards.reduce((s, o) => s + o.monto, 0);
          return (
            <div key={etapa.id} className="w-[290px] shrink-0 flex flex-col">
              <div className="flex items-center justify-between px-2.5 py-2 mb-2 sticky top-0">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${etapa.color}`} />
                  <span className="text-sm font-semibold text-navy-800">{etapa.nombre}</span>
                  <span className="text-xs text-slate-400 bg-slate-100 rounded-full px-1.5">{cards.length}</span>
                </div>
              </div>
              <div className="text-[11px] text-slate-400 px-2.5 -mt-1 mb-2">{fmtUSD(total)}</div>
              <div className="space-y-2.5 flex-1 min-h-[120px]">
                {cards.map((o) => {
                  const v = getVendedor(o.vendedor);
                  const ch = CANALES[o.canal];
                  const dest = DESTINOS.find((d) => d.nombre === o.destino);
                  return (
                    <div key={o.id} className="card card-hover p-3.5 relative group">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={`/crm/oportunidad/${o.id}`} className="flex items-center gap-2 min-w-0 flex-1">
                          <span className="text-base">{dest?.emoji || "✈️"}</span>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-navy-900 truncate group-hover:text-sky2-700">{o.clienteNombre}</div>
                            <div className="text-xs text-slate-400 truncate">{o.destino}</div>
                          </div>
                        </Link>
                        <button onClick={() => setMenuCard(menuCard === o.id ? null : o.id)} className="text-slate-300 hover:text-slate-600 p-0.5">
                          <Icon name="dots" className="w-4 h-4" />
                        </button>
                        {menuCard === o.id && (
                          <>
                            <div className="fixed inset-0 z-10" onClick={() => setMenuCard(null)} />
                            <div className="absolute right-0 top-7 w-48 bg-white rounded-xl shadow-soft border border-slate-200 z-20 py-1 animate-scale-in">
                              <Link href={`/crm/oportunidad/${o.id}`} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"><Icon name="eye" className="w-4 h-4 text-slate-400" />Ver detalle</Link>
                              <Link href="/cotizador/nueva" className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"><Icon name="calculator" className="w-4 h-4 text-slate-400" />Crear cotización</Link>
                              <div className="border-t border-slate-100 my-1" />
                              <div className="px-3 py-1 text-[10px] uppercase text-slate-400">Mover a</div>
                              {ETAPAS.filter((e) => e.id !== o.etapa).map((e) => (
                                <button key={e.id} onClick={() => move(o.id, e.id)} className="flex items-center gap-2 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 w-full text-left">
                                  <span className={`w-2 h-2 rounded-full ${e.color}`} />{e.nombre}
                                </button>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-2.5 text-xs text-slate-500">
                        <Icon name="calculator" className="w-3.5 h-3.5 text-slate-300" />
                        <span className="font-semibold text-navy-800">{fmtUSD(o.monto)}</span>
                        <span className="text-slate-300">·</span>
                        <span>{o.pax} pax</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-2 text-[11px] text-slate-400">
                        <Icon name="clock" className="w-3 h-3" /> Viaje: {o.fechaViaje}
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-50">
                        <div className="flex items-center gap-1.5">
                          <Avatar initials={v.iniciales} color={v.color} size="w-6 h-6" text="text-[10px]" />
                          <Icon name={ch.icon} className={`w-3.5 h-3.5 ${ch.color}`} />
                        </div>
                        <Badge className={PRIORIDADES[o.prioridad].clase + " !py-0.5 !text-[10px]"}>{PRIORIDADES[o.prioridad].label}</Badge>
                      </div>
                      <div className="text-[10px] text-slate-300 mt-1.5">{o.ultimaActividad}</div>
                    </div>
                  );
                })}
                {cards.length === 0 && (
                  <div className="rounded-xl border-2 border-dashed border-slate-200 py-8 text-center text-xs text-slate-300">Sin oportunidades</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal nueva oportunidad */}
      <Modal
        open={showNueva}
        onClose={() => setShowNueva(false)}
        title="Nueva oportunidad"
        subtitle="Cargá los datos del prospecto"
        size="max-w-2xl"
        footer={
          <>
            <button onClick={() => setShowNueva(false)} className="btn-outline">Cancelar</button>
            <button onClick={() => { setShowNueva(false); flash("Oportunidad creada en el pipeline"); }} className="btn-primary">Crear oportunidad</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Cliente</label><select className="input">{CLIENTES.map((c) => <option key={c.id}>{c.nombre}</option>)}</select></div>
          <div><label className="label">Canal de origen</label><select className="input"><option>WhatsApp</option><option>Instagram</option><option>Facebook</option><option>Web</option></select></div>
          <div><label className="label">Destino solicitado</label><select className="input">{DESTINOS.map((d) => <option key={d.id}>{d.nombre}</option>)}</select></div>
          <div><label className="label">Pasajeros</label><input type="number" defaultValue={2} className="input" /></div>
          <div><label className="label">Fecha estimada de viaje</label><input type="date" className="input" /></div>
          <div><label className="label">Monto estimado (USD)</label><input type="number" defaultValue={3000} className="input" /></div>
          <div><label className="label">Vendedor asignado</label><select className="input">{VENDEDORES.map((v) => <option key={v.id}>{v.nombre}</option>)}</select></div>
          <div><label className="label">Prioridad</label><select className="input"><option>Alta</option><option>Media</option><option>Baja</option></select></div>
          <div className="col-span-2"><label className="label">Notas</label><textarea rows={2} className="input" placeholder="Detalles del requerimiento del cliente…" /></div>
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
