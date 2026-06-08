"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { CURRENT_USER, NOTIFICACIONES } from "@/lib/data";

export default function Topbar({ onMenu }) {
  const [showNotif, setShowNotif] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const unread = NOTIFICACIONES.filter((n) => !n.leida).length;

  return (
    <header className="sticky top-0 z-20 h-16 glass-topbar border-b border-slate-200/70 flex items-center gap-3 px-4 lg:px-6">
      <button onClick={onMenu} className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100">
        <Icon name="menu" className="w-5 h-5" />
      </button>

      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Icon name="search" className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          placeholder="Buscar clientes, cotizaciones, destinos…"
          className="w-full bg-slate-100/70 border border-transparent rounded-xl pl-10 pr-4 py-2.5 text-sm placeholder:text-slate-400 outline-none focus:bg-white focus:border-sky2-300 focus:ring-4 focus:ring-sky2-100 transition-all"
        />
        <kbd className="hidden md:inline absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 bg-white border border-slate-200 rounded px-1.5 py-0.5">
          ⌘K
        </kbd>
      </div>

      <div className="flex-1" />

      {/* Quick action */}
      <Link href="/cotizador/nueva" className="btn-gold hidden sm:inline-flex">
        <Icon name="plus" className="w-4 h-4" strokeWidth={2.4} />
        Nueva cotización
      </Link>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => { setShowNotif(!showNotif); setShowUser(false); }}
          className="relative w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors"
        >
          <Icon name="bell" className="w-5 h-5" />
          {unread > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
          )}
        </button>
        {showNotif && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setShowNotif(false)} />
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-soft border border-slate-200 z-20 animate-scale-in overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                <span className="font-semibold text-navy-900 text-sm">Notificaciones</span>
                <span className="text-[11px] text-sky2-600 font-medium">{unread} nuevas</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {NOTIFICACIONES.map((n) => (
                  <div key={n.id} className={`flex gap-3 px-4 py-3 hover:bg-slate-50 transition-colors ${!n.leida ? "bg-sky2-50/30" : ""}`}>
                    <div className={`w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center shrink-0 ${n.color}`}>
                      <Icon name={n.icon} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-navy-800">{n.titulo}</p>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug">{n.texto}</p>
                      <p className="text-[11px] text-slate-400 mt-1">{n.hora}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/omnicanal" className="block text-center text-sm font-medium text-navy-700 py-3 border-t border-slate-100 hover:bg-slate-50">
                Ver bandeja completa
              </Link>
            </div>
          </>
        )}
      </div>

      {/* User */}
      <div className="relative">
        <button
          onClick={() => { setShowUser(!showUser); setShowNotif(false); }}
          className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-xl hover:bg-slate-100 transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-navy-700 to-navy-800 flex items-center justify-center text-white text-sm font-semibold">
            {CURRENT_USER.initials}
          </div>
          <div className="hidden md:block text-left">
            <div className="text-sm font-semibold text-navy-900 leading-none">{CURRENT_USER.name}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{CURRENT_USER.role}</div>
          </div>
          <Icon name="chevronDown" className="w-4 h-4 text-slate-400 hidden md:block" />
        </button>
        {showUser && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setShowUser(false)} />
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-soft border border-slate-200 z-20 animate-scale-in overflow-hidden py-1.5">
              <div className="px-4 py-3 border-b border-slate-100">
                <div className="text-sm font-semibold text-navy-900">{CURRENT_USER.name}</div>
                <div className="text-xs text-slate-400">{CURRENT_USER.email}</div>
              </div>
              {[
                { label: "Mi perfil", icon: "user", href: "/vendedores" },
                { label: "Configuración", icon: "settings", href: "/admin" },
                { label: "Asistente IA", icon: "sparkles", href: "/ia" },
              ].map((i) => (
                <Link key={i.label} href={i.href} onClick={() => setShowUser(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50">
                  <Icon name={i.icon} className="w-4 h-4 text-slate-400" />
                  {i.label}
                </Link>
              ))}
              <div className="border-t border-slate-100 mt-1 pt-1">
                <Link href="/" className="flex items-center gap-3 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50">
                  <Icon name="logout" className="w-4 h-4" />
                  Cerrar sesión
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
