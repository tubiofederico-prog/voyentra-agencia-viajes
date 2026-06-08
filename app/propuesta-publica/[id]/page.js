"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import Modal from "@/components/Modal";
import ProposalDocument, { PROPUESTA_DEMO } from "@/components/ProposalDocument";

export default function PropuestaPublica({ params }) {
  const { id } = params;
  const data = { ...PROPUESTA_DEMO, id };
  const [modal, setModal] = useState(null);
  const [enviado, setEnviado] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 py-6 px-4">
      {/* Barra superior cliente */}
      <div className="max-w-3xl mx-auto mb-4 flex items-center justify-between text-sm">
        <span className="chip bg-white text-slate-500 border border-slate-200 shadow-sm"><Icon name="shield" className="w-3.5 h-3.5 text-emerald-500" />Propuesta verificada · Voyentra</span>
        <Link href="/" className="text-slate-400 hover:text-navy-700">Volver al inicio</Link>
      </div>

      <div className="max-w-3xl mx-auto">
        <ProposalDocument data={data} publico />
      </div>

      {/* Barra fija de acción */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur border-t border-slate-200 p-4 z-30">
        <div className="max-w-3xl mx-auto flex gap-3">
          <button onClick={() => setModal("interes")} className="btn-gold flex-1 py-3"><Icon name="checkCircle" className="w-5 h-5" />Estoy interesado</button>
          <button onClick={() => setModal("whatsapp")} className="btn bg-emerald-500 text-white hover:bg-emerald-600 flex-1 py-3"><Icon name="whatsapp" className="w-5 h-5" />Consultar por WhatsApp</button>
        </div>
      </div>
      <div className="h-20" />

      {/* Modal interés */}
      <Modal open={modal === "interes"} onClose={() => { setModal(null); setEnviado(false); }} title={enviado ? "¡Gracias!" : "¡Genial! Confirmá tu interés"} subtitle={enviado ? "" : "Tu asesor se contactará a la brevedad"}
        footer={enviado ? <button onClick={() => { setModal(null); setEnviado(false); }} className="btn-primary w-full">Cerrar</button> : <><button onClick={() => setModal(null)} className="btn-outline">Cancelar</button><button onClick={() => setEnviado(true)} className="btn-gold">Confirmar interés</button></>}>
        {enviado ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto"><Icon name="checkCircle" className="w-8 h-8" /></div>
            <p className="text-navy-800 font-semibold mt-4">Recibimos tu solicitud</p>
            <p className="text-sm text-slate-500 mt-1">Valentina Ruiz te escribirá por WhatsApp en breve para coordinar los próximos pasos.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div><label className="label">Nombre</label><input className="input" defaultValue="Gerardo López" /></div>
            <div><label className="label">Teléfono</label><input className="input" placeholder="+54 9 11 ..." /></div>
            <div><label className="label">Comentario (opcional)</label><textarea rows={2} className="input" placeholder="Quisiera ajustar las fechas…" /></div>
          </div>
        )}
      </Modal>

      {/* Modal whatsapp */}
      <Modal open={modal === "whatsapp"} onClose={() => setModal(null)} title="Consultar por WhatsApp" subtitle="Te conectamos con tu asesor"
        footer={<button onClick={() => setModal(null)} className="btn bg-emerald-500 text-white hover:bg-emerald-600 w-full"><Icon name="whatsapp" className="w-4 h-4" />Abrir WhatsApp</button>}>
        <div className="text-center py-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto"><Icon name="whatsapp" className="w-7 h-7" /></div>
          <p className="text-navy-800 font-semibold mt-3">Valentina Ruiz</p>
          <p className="text-sm text-slate-500">Asesora de viajes · Voyentra</p>
          <p className="text-xs text-slate-400 mt-2">+54 11 5555-2020</p>
        </div>
      </Modal>
    </div>
  );
}
