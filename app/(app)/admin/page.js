"use client";
import { useState } from "react";
import Icon from "@/components/Icon";
import { PageHeader, Badge, Avatar } from "@/components/ui";
import { VENDEDORES, CURRENT_USER, ETAPAS, CANALES, AGENCY } from "@/lib/data";

const SECCIONES = [
  { key: "usuarios", label: "Usuarios y roles", icon: "users" },
  { key: "comercial", label: "Parámetros comerciales", icon: "dollar" },
  { key: "crm", label: "Estados del CRM", icon: "kanban" },
  { key: "plantillas", label: "Plantillas de propuestas", icon: "doc" },
  { key: "canales", label: "Canales", icon: "inbox" },
  { key: "branding", label: "Branding", icon: "sparkles" },
  { key: "auditoria", label: "Auditoría", icon: "shield" },
];

const ROLES = { Admin: "bg-rose-50 text-rose-600 border-rose-200", Gerente: "bg-gold-50 text-gold-700 border-gold-200", Vendedor: "bg-sky2-50 text-sky2-700 border-sky2-200" };

export default function AdminPage() {
  const [sec, setSec] = useState("usuarios");
  const [toast, setToast] = useState(null);
  const flash = (m) => { setToast(m); setTimeout(() => setToast(null), 2000); };

  const usuarios = [
    { nombre: CURRENT_USER.name, email: CURRENT_USER.email, rol: "Gerente", iniciales: CURRENT_USER.initials, color: "bg-navy-700" },
    ...VENDEDORES.map((v) => ({ nombre: v.nombre, email: v.email, rol: "Vendedor", iniciales: v.iniciales, color: v.color })),
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader title="Administración" subtitle="Configuración general de la plataforma" breadcrumbs={[{ label: "Administración" }]} />

      <div className="grid lg:grid-cols-[240px_1fr] gap-4">
        {/* Side nav */}
        <div className="card p-2 h-fit">
          {SECCIONES.map((s) => (
            <button key={s.key} onClick={() => setSec(s.key)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${sec === s.key ? "bg-navy-800 text-white" : "text-slate-600 hover:bg-slate-50"}`}>
              <Icon name={s.icon} className="w-4 h-4" />{s.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-4">
          {sec === "usuarios" && (
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4"><h3 className="font-bold text-navy-900">Gestión de usuarios</h3><button onClick={() => flash("Invitación enviada")} className="btn-primary"><Icon name="plus" className="w-4 h-4" />Invitar usuario</button></div>
              <div className="space-y-2">
                {usuarios.map((u, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50">
                    <Avatar initials={u.iniciales} color={u.color} />
                    <div className="flex-1 min-w-0"><div className="text-sm font-medium text-navy-800">{u.nombre}</div><div className="text-xs text-slate-400">{u.email}</div></div>
                    <Badge className={ROLES[u.rol]}>{u.rol}</Badge>
                    <button className="text-slate-300 hover:text-slate-600 p-1"><Icon name="dots" className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {sec === "comercial" && (
            <div className="space-y-4">
              <div className="card p-5">
                <h3 className="font-bold text-navy-900 mb-4">Márgenes por producto</h3>
                <div className="space-y-3">
                  {[{ p: "Aéreos", m: 8 }, { p: "Hoteles", m: 18 }, { p: "Paquetes", m: 22 }, { p: "Excursiones", m: 25 }, { p: "Asistencia", m: 30 }].map((x) => (
                    <div key={x.p} className="flex items-center gap-4"><span className="text-sm text-slate-600 w-28">{x.p}</span><input type="range" min={0} max={40} defaultValue={x.m} className="flex-1 accent-gold-500" /><span className="text-sm font-semibold text-navy-800 w-12 text-right">{x.m}%</span></div>
                  ))}
                </div>
              </div>
              <div className="card p-5">
                <h3 className="font-bold text-navy-900 mb-4">Configuración de monedas</h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {[{ m: "USD", v: "1.00", d: "Moneda base" }, { m: "EUR", v: "0.92", d: "Cotización" }, { m: "ARS", v: "1.050", d: "Cotización" }].map((x) => (
                    <div key={x.m} className="rounded-xl border border-slate-200 p-3"><div className="font-semibold text-navy-800">{x.m}</div><div className="text-xs text-slate-400">{x.d}</div><input className="input mt-2 !py-1.5 text-sm" defaultValue={x.v} /></div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {sec === "crm" && (
            <div className="card p-5">
              <h3 className="font-bold text-navy-900 mb-4">Estados del CRM</h3>
              <p className="text-sm text-slate-500 mb-4">Personalizá las etapas del pipeline comercial.</p>
              <div className="space-y-2">
                {ETAPAS.map((e) => (
                  <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100">
                    <Icon name="dots" className="w-4 h-4 text-slate-300" />
                    <span className={`w-3 h-3 rounded-full ${e.color}`} />
                    <input defaultValue={e.nombre} className="input !py-1.5 flex-1 text-sm" />
                    <button className="text-slate-300 hover:text-rose-500"><Icon name="trash" className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
              <button onClick={() => flash("Etapa agregada")} className="btn-outline w-full mt-3"><Icon name="plus" className="w-4 h-4" />Agregar etapa</button>
            </div>
          )}

          {sec === "plantillas" && (
            <div className="grid sm:grid-cols-2 gap-4">
              {["Propuesta Premium", "Propuesta Estándar", "Luna de miel", "Corporativa"].map((t, i) => (
                <div key={t} className="card card-hover p-5">
                  <div className={`h-24 rounded-xl bg-gradient-to-br ${["from-navy-700 to-navy-900", "from-sky2-400 to-sky2-600", "from-rose-400 to-pink-400", "from-slate-500 to-slate-700"][i]} mb-3 flex items-center justify-center text-white`}><Icon name="doc" className="w-8 h-8" /></div>
                  <div className="font-semibold text-navy-800">{t}</div>
                  <div className="flex gap-2 mt-3"><button onClick={() => flash("Plantilla en edición")} className="btn-outline flex-1 !py-2 text-xs">Editar</button>{i === 0 && <Badge className="bg-emerald-50 text-emerald-600 border-emerald-200 self-center">Activa</Badge>}</div>
                </div>
              ))}
            </div>
          )}

          {sec === "canales" && (
            <div className="card p-5">
              <h3 className="font-bold text-navy-900 mb-4">Canales conectados</h3>
              <div className="space-y-2">
                {Object.entries(CANALES).map(([k, c]) => (
                  <div key={k} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100">
                    <div className={`w-9 h-9 rounded-lg ${c.bg} ${c.color} flex items-center justify-center`}><Icon name={c.icon} className="w-4 h-4" /></div>
                    <div className="flex-1"><div className="text-sm font-medium text-navy-800">{k}</div><div className="text-xs text-emerald-600 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />Conectado</div></div>
                    <button onClick={() => flash(`${k} configurado`)} className="btn-outline !py-1.5 text-xs">Configurar</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {sec === "branding" && (
            <div className="card p-5">
              <h3 className="font-bold text-navy-900 mb-4">Branding de la agencia</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label">Nombre comercial</label><input className="input" defaultValue={AGENCY.name} /></div>
                <div><label className="label">Eslogan</label><input className="input" defaultValue={AGENCY.tagline} /></div>
                <div><label className="label">Email</label><input className="input" defaultValue={AGENCY.email} /></div>
                <div><label className="label">Teléfono</label><input className="input" defaultValue={AGENCY.phone} /></div>
              </div>
              <div className="mt-4"><label className="label">Color principal</label>
                <div className="flex gap-2">{["bg-navy-800", "bg-sky2-600", "bg-emerald-600", "bg-rose-500", "bg-violet-600"].map((c, i) => <button key={c} className={`w-10 h-10 rounded-xl ${c} ${i === 0 ? "ring-2 ring-offset-2 ring-navy-700" : ""}`} />)}</div>
              </div>
              <button onClick={() => flash("Branding guardado")} className="btn-primary mt-5">Guardar cambios</button>
            </div>
          )}

          {sec === "auditoria" && (
            <div className="card p-5">
              <h3 className="font-bold text-navy-900 mb-4">Auditoría de actividad</h3>
              <div className="space-y-1">
                {[
                  { u: "Lucía Méndez", a: "modificó los márgenes comerciales", d: "Hoy 09:12" },
                  { u: "Sofía Bianchi", a: "cerró la venta COT-1042", d: "Hoy 08:40" },
                  { u: "Sistema", a: "la IA derivó una conversación a vendedor", d: "Ayer 18:22" },
                  { u: "Valentina Ruiz", a: "generó la propuesta PRO-2088", d: "Ayer 16:05" },
                  { u: "Carla Domínguez", a: "creó una nueva oferta en la vidriera", d: "02 Sep 14:30" },
                ].map((l, i) => (
                  <div key={i} className="flex items-center gap-3 py-2.5 border-b border-slate-50 last:border-0">
                    <div className="w-8 h-8 rounded-lg bg-slate-50 text-slate-500 flex items-center justify-center"><Icon name="shield" className="w-4 h-4" /></div>
                    <div className="flex-1 text-sm text-slate-600"><span className="font-medium text-navy-800">{l.u}</span> {l.a}</div>
                    <span className="text-xs text-slate-400">{l.d}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-soft flex items-center gap-2 animate-fade-in"><Icon name="checkCircle" className="w-4 h-4 text-emerald-400" />{toast}</div>}
    </div>
  );
}
