"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import Modal from "@/components/Modal";
import { PageHeader, Badge } from "@/components/ui";
import { PROPUESTAS, ESTADOS_PROPUESTA, getVendedor, fmtUSD } from "@/lib/data";

const FILTROS = ["Todas", "borrador", "enviada", "vista", "aceptada", "vencida"];

export default function PropuestasPage() {
  const [filtro, setFiltro] = useState("Todas");
  const [showEnvio, setShowEnvio] = useState(null);
  const [showHist, setShowHist] = useState(null);
  const [toast, setToast] = useState(null);
  const flash = (m) => { setToast(m); setTimeout(() => setToast(null), 2200); };

  const lista = PROPUESTAS.filter((p) => filtro === "Todas" || p.estado === filtro);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Propuestas Comerciales"
        subtitle="Gestioná las propuestas generadas y su estado de visualización"
        breadcrumbs={[{ label: "Propuestas" }]}
        actions={<Link href="/cotizador/nueva" className="btn-gold"><Icon name="plus" className="w-4 h-4" strokeWidth={2.4} />Nueva propuesta</Link>}
      />

      <div className="flex gap-1.5 mb-4 flex-wrap">
        {FILTROS.map((f) => (
          <button key={f} onClick={() => setFiltro(f)} className={`chip border capitalize ${filtro === f ? "bg-navy-800 text-white border-navy-800" : "bg-white text-slate-500 border-slate-200"}`}>
            {f === "Todas" ? "Todas" : ESTADOS_PROPUESTA[f].label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {lista.map((p) => {
          const v = getVendedor(p.vendedor);
          const st = ESTADOS_PROPUESTA[p.estado];
          return (
            <div key={p.id} className="card card-hover p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs text-slate-400 font-medium">{p.id}</div>
                  <h3 className="font-bold text-navy-900 mt-0.5">{p.destino}</h3>
                  <div className="text-sm text-slate-500">{p.cliente} · {p.tipo}</div>
                </div>
                <Badge className={st.clase}>{st.label}</Badge>
              </div>
              <div className="flex items-end justify-between mt-4">
                <div><div className="text-xs text-slate-400">Monto</div><div className="text-xl font-bold text-navy-900">{fmtUSD(p.monto)}</div></div>
                <div className="text-right text-xs text-slate-400">
                  <div className="flex items-center gap-1 justify-end"><Icon name="eye" className="w-3.5 h-3.5" />{p.vistas} vistas</div>
                  <div className="mt-0.5">{p.creada}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-50">
                <Link href={`/propuestas/${p.id}`} className="btn-outline flex-1 !py-2 text-xs"><Icon name="eye" className="w-3.5 h-3.5" />Ver</Link>
                <button onClick={() => flash("Link copiado al portapapeles")} className="btn-outline !px-2.5 !py-2" title="Copiar link"><Icon name="link" className="w-4 h-4" /></button>
                <button onClick={() => flash("Descargando PDF…")} className="btn-outline !px-2.5 !py-2" title="Descargar PDF"><Icon name="download" className="w-4 h-4" /></button>
                <button onClick={() => setShowEnvio(p)} className="btn-outline !px-2.5 !py-2 text-emerald-600" title="Enviar por WhatsApp"><Icon name="whatsapp" className="w-4 h-4" /></button>
              </div>
              <button onClick={() => setShowHist(p)} className="text-xs text-slate-400 hover:text-sky2-600 mt-2.5 flex items-center gap-1"><Icon name="clock" className="w-3.5 h-3.5" />Historial de visualizaciones</button>
            </div>
          );
        })}
      </div>

      {/* Modal envío */}
      <Modal open={!!showEnvio} onClose={() => setShowEnvio(null)} title="Enviar propuesta" subtitle={showEnvio ? `${showEnvio.id} · ${showEnvio.cliente}` : ""}
        footer={<><button onClick={() => setShowEnvio(null)} className="btn-outline">Cancelar</button><button onClick={() => { setShowEnvio(null); flash("Propuesta enviada por WhatsApp"); }} className="btn-primary"><Icon name="send" className="w-4 h-4" />Enviar ahora</button></>}>
        <div className="space-y-4">
          <div className="flex gap-2">
            <button className="btn-outline flex-1 !border-emerald-200 text-emerald-600"><Icon name="whatsapp" className="w-4 h-4" />WhatsApp</button>
            <button className="btn-outline flex-1"><Icon name="mail" className="w-4 h-4" />Email</button>
            <button className="btn-outline flex-1"><Icon name="link" className="w-4 h-4" />Link</button>
          </div>
          <div><label className="label">Mensaje</label><textarea rows={4} className="input" defaultValue={`¡Hola ${showEnvio?.cliente?.split(" ")[0] || ""}! Te comparto la propuesta para ${showEnvio?.destino}. Cualquier consulta quedo a disposición. ✈️`} /></div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-2 text-sm text-slate-600">
            <Icon name="link" className="w-4 h-4 text-slate-400" />voyentra.com/p/{showEnvio?.id}
          </div>
        </div>
      </Modal>

      {/* Modal historial */}
      <Modal open={!!showHist} onClose={() => setShowHist(null)} title="Historial de visualizaciones" subtitle={showHist?.id} size="max-w-md">
        <div className="space-y-3">
          {showHist?.vistas === 0 ? (
            <p className="text-sm text-slate-400 text-center py-6">El cliente aún no abrió esta propuesta.</p>
          ) : (
            [...Array(showHist?.vistas || 0)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center"><Icon name="eye" className="w-4 h-4" /></div>
                <div className="flex-1"><div className="text-sm font-medium text-navy-800">Vista #{i + 1}</div><div className="text-xs text-slate-400">Hace {i + 1} día(s) · Dispositivo móvil</div></div>
                <span className="text-xs text-slate-400">{2 + i} min</span>
              </div>
            ))
          )}
        </div>
      </Modal>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in"><Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
