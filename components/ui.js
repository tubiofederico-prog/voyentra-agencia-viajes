import Link from "next/link";
import Icon from "./Icon";

// ---------- Avatar ----------
export function Avatar({ initials, color = "bg-navy-700", size = "w-9 h-9", text = "text-sm" }) {
  return (
    <div className={`${size} ${color} ${text} rounded-xl flex items-center justify-center font-semibold text-white shadow-sm shrink-0`}>
      {initials}
    </div>
  );
}

// ---------- Badge ----------
export function Badge({ children, className = "", dot }) {
  return (
    <span className={`chip border ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />}
      {children}
    </span>
  );
}

// ---------- KPI Card ----------
export function KpiCard({ icon, label, value, delta, deltaUp = true, accent = "navy", sub }) {
  const accents = {
    navy: "bg-navy-50 text-navy-700",
    gold: "bg-gold-50 text-gold-600",
    sky: "bg-sky2-50 text-sky2-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600",
    rose: "bg-rose-50 text-rose-600",
  };
  return (
    <div className="card card-hover p-5">
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${accents[accent]}`}>
          <Icon name={icon} className="w-5 h-5" />
        </div>
        {delta != null && (
          <span className={`chip ${deltaUp ? "text-emerald-700 bg-emerald-50" : "text-rose-600 bg-rose-50"} font-semibold`}>
            <Icon name={deltaUp ? "arrowUp" : "arrowDown"} className="w-3 h-3" strokeWidth={2.5} />
            {delta}
          </span>
        )}
      </div>
      <div className="mt-4">
        <div className="text-2xl font-bold text-navy-900 tracking-tight">{value}</div>
        <div className="text-sm text-slate-500 mt-0.5">{label}</div>
        {sub && <div className="text-xs text-slate-400 mt-1">{sub}</div>}
      </div>
    </div>
  );
}

// ---------- Section Header ----------
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-end justify-between mb-4 gap-4">
      <div>
        <h2 className="text-lg font-bold text-navy-900">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ---------- Page Header with breadcrumbs ----------
export function PageHeader({ breadcrumbs = [], title, subtitle, actions }) {
  return (
    <div className="mb-6">
      <nav className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
        <Link href="/dashboard" className="hover:text-navy-600 transition-colors">
          Inicio
        </Link>
        {breadcrumbs.map((b, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <Icon name="chevronRight" className="w-3 h-3" />
            {b.href ? (
              <Link href={b.href} className="hover:text-navy-600 transition-colors">
                {b.label}
              </Link>
            ) : (
              <span className="text-slate-600 font-medium">{b.label}</span>
            )}
          </span>
        ))}
      </nav>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900 tracking-tight">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
      </div>
    </div>
  );
}

// ---------- Empty State ----------
export function EmptyState({ icon = "inbox", title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-300 mb-4">
        <Icon name={icon} className="w-7 h-7" />
      </div>
      <h3 className="text-base font-semibold text-navy-800">{title}</h3>
      {subtitle && <p className="text-sm text-slate-500 mt-1 max-w-sm">{subtitle}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

// ---------- Progress Bar ----------
export function ProgressBar({ value, color = "bg-navy-700", track = "bg-slate-100" }) {
  return (
    <div className={`w-full h-2 rounded-full ${track} overflow-hidden`}>
      <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  );
}

// ---------- Tabs (link-based) ----------
export function TabLinks({ tabs, active }) {
  return (
    <div className="flex items-center gap-1 border-b border-slate-200 overflow-x-auto">
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${
            active === t.key
              ? "border-navy-800 text-navy-900"
              : "border-transparent text-slate-500 hover:text-navy-700"
          }`}
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
}

// ---------- Channel pill ----------
export function ChannelPill({ canal, channelMap }) {
  const c = channelMap[canal];
  if (!c) return null;
  return (
    <span className={`chip ${c.bg} ${c.color} font-medium`}>
      <Icon name={c.icon} className="w-3.5 h-3.5" />
      {canal}
    </span>
  );
}
