"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { AGENCY } from "@/lib/data";

const NAV = [
  {
    section: "Principal",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
      { href: "/omnicanal", label: "Omnicanal", icon: "inbox", badge: "4" },
      { href: "/crm", label: "CRM Comercial", icon: "kanban" },
    ],
  },
  {
    section: "Cotizaciones",
    items: [
      { href: "/cotizador", label: "Cotizador", icon: "calculator" },
      { href: "/cotizador/multidestino", label: "Multidestino", icon: "compass" },
      { href: "/cotizador/multiopcion", label: "Multiopción", icon: "layers" },
      { href: "/cotizaciones", label: "Base de datos", icon: "database" },
    ],
  },
  {
    section: "Comercial",
    items: [
      { href: "/propuestas", label: "Propuestas", icon: "doc", badge: "2" },
      { href: "/ofertas", label: "Ofertas & Vidriera", icon: "tag" },
      { href: "/reportes", label: "Métricas & Reportes", icon: "chart" },
    ],
  },
  {
    section: "Gestión",
    items: [
      { href: "/clientes", label: "Clientes", icon: "users" },
      { href: "/vendedores", label: "Vendedores", icon: "briefcase" },
      { href: "/ia", label: "Inteligencia Artificial", icon: "sparkles" },
      { href: "/admin", label: "Administración", icon: "settings" },
    ],
  },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const pathname = usePathname();
  const isActive = (href) =>
    href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-navy-950/40 z-30 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-[260px] bg-navy-900 text-slate-300 flex flex-col transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand */}
        <div className="h-16 flex items-center gap-3 px-5 border-b border-white/5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center shadow-glow">
            <Icon name="plane" className="w-5 h-5 text-navy-900" fill />
          </div>
          <div>
            <div className="text-white font-bold tracking-tight leading-none">{AGENCY.name}</div>
            <div className="text-[10px] text-gold-300/80 uppercase tracking-[0.18em] mt-0.5">
              {AGENCY.tagline}
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {NAV.map((group) => (
            <div key={group.section}>
              <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                {group.section}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        active
                          ? "bg-white/10 text-white shadow-sm"
                          : "text-slate-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <span className={active ? "text-gold-300" : "text-slate-500 group-hover:text-slate-300"}>
                        <Icon name={item.icon} className="w-[18px] h-[18px]" />
                      </span>
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span className="text-[10px] font-bold bg-gold-400 text-navy-900 rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                          {item.badge}
                        </span>
                      )}
                      {active && <span className="w-1 h-1 rounded-full bg-gold-300" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer card */}
        <div className="p-3 border-t border-white/5">
          <div className="rounded-xl bg-gradient-to-br from-white/10 to-white/5 p-3.5 border border-white/5">
            <div className="flex items-center gap-2 text-gold-300 mb-1.5">
              <Icon name="sparkles" className="w-4 h-4" />
              <span className="text-xs font-semibold text-white">Asistente IA activo</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              12 conversaciones gestionadas hoy sin intervención humana.
            </p>
            <Link href="/ia" className="mt-2.5 flex items-center gap-1 text-[11px] font-medium text-gold-300 hover:text-gold-200">
              Configurar IA <Icon name="arrowRight" className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
