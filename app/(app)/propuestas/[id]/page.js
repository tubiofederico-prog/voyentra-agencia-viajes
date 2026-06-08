"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHeader, Badge } from "@/components/ui";
import ProposalDocument, { PROPUESTA_DEMO } from "@/components/ProposalDocument";
import { getPropuesta, ESTADOS_PROPUESTA } from "@/lib/data";

export default function PropuestaDetalle({ params }) {
  const { id } = params;
  const p = getPropuesta(id) || { id, estado: "vista", vistas: 3 };
  const [toast, setToast] = useState(null);
  const flash = (m) => { setToast(m); setTimeout(() => setToast(null), 2200); };
  const data = { ...PROPUESTA_DEMO, id };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={`Propuesta ${id}`}
        subtitle="Vista previa interna del documento comercial"
        breadcrumbs={[{ label: "Propuestas", href: "/propuestas" }, { label: id }]}
        actions={
          <>
            <Badge className={ESTADOS_PROPUESTA[p.estado]?.clase}>{ESTADOS_PROPUESTA[p.estado]?.label}</Badge>
            <button onClick={() => flash("Descargando PDF…")} className="btn-outline"><Icon name="download" className="w-4 h-4" />PDF</button>
            <button onClick={() => flash("Link público copiado")} className="btn-outline"><Icon name="link" className="w-4 h-4" />Copiar link</button>
            <Link href={`/propuesta-publica/${id}`} target="_blank" className="btn-gold"><Icon name="globe" className="w-4 h-4" />Ver como cliente</Link>
          </>
        }
      />

      <div className="grid lg:grid-cols-[1fr_300px] gap-4">
        <div className="max-w-3xl">
          <ProposalDocument data={data} />
        </div>
        <div className="space-y-4">
          <div className="card p-5 lg:sticky lg:top-20">
            <h3 className="font-bold text-navy-900 mb-3">Acciones</h3>
            <div className="space-y-2">
              <button onClick={() => flash("Propuesta enviada por WhatsApp")} className="btn bg-emerald-500 text-white hover:bg-emerald-600 w-full"><Icon name="whatsapp" className="w-4 h-4" />Enviar por WhatsApp</button>
              <button onClick={() => flash("Email enviado")} className="btn-outline w-full"><Icon name="mail" className="w-4 h-4" />Enviar por email</button>
              <Link href={`/propuesta-publica/${id}`} target="_blank" className="btn-outline w-full"><Icon name="eye" className="w-4 h-4" />Previsualizar público</Link>
              <button onClick={() => flash("Propuesta duplicada")} className="btn-outline w-full"><Icon name="copy" className="w-4 h-4" />Duplicar</button>
            </div>
            <div className="border-t border-slate-100 mt-4 pt-4">
              <div className="text-xs text-slate-400 uppercase mb-2">Seguimiento</div>
              <div className="flex items-center justify-between text-sm py-1"><span className="text-slate-500">Vistas</span><span className="font-semibold text-navy-800">{p.vistas}</span></div>
              <div className="flex items-center justify-between text-sm py-1"><span className="text-slate-500">Estado</span><Badge className={ESTADOS_PROPUESTA[p.estado]?.clase}>{ESTADOS_PROPUESTA[p.estado]?.label}</Badge></div>
            </div>
          </div>
        </div>
      </div>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in"><Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
