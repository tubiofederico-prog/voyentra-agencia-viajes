import Link from "next/link";
import Icon from "@/components/Icon";
import { AGENCY } from "@/lib/data";

const FEATURES = [
  { icon: "inbox", title: "Omnicanal con IA", desc: "WhatsApp, Instagram, Facebook y Web unificados. La IA califica leads 24/7." },
  { icon: "kanban", title: "CRM Comercial", desc: "Pipeline visual de oportunidades, del primer contacto al cierre." },
  { icon: "calculator", title: "Cotizador turístico", desc: "Aéreos, hoteles, transfers y excursiones. Multidestino y multiopción." },
  { icon: "doc", title: "Propuestas premium", desc: "Documentos comerciales con tu branding, link público y PDF." },
  { icon: "tag", title: "Vidriera digital", desc: "Publicá ofertas y convertí cotizaciones en paquetes destacados." },
  { icon: "chart", title: "Analítica comercial", desc: "Conversión, ranking de vendedores y destinos más vendidos." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-navy-900 text-white relative overflow-hidden">
      {/* glow background */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-sky2-500/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Nav */}
        <header className="h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center">
              <Icon name="plane" className="w-5 h-5 text-navy-900" fill />
            </div>
            <div>
              <div className="font-bold tracking-tight leading-none text-lg">{AGENCY.name}</div>
              <div className="text-[10px] text-gold-300/80 uppercase tracking-[0.2em]">{AGENCY.tagline}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/ofertas-publicas" className="text-sm text-slate-300 hover:text-white px-4 py-2 transition-colors">
              Vidriera pública
            </Link>
            <Link href="/dashboard" className="btn-gold">
              Ingresar a la plataforma
            </Link>
          </div>
        </header>

        {/* Hero */}
        <section className="pt-20 pb-16 text-center max-w-3xl mx-auto">
          <span className="chip bg-white/10 text-gold-300 border border-white/10 mb-6">
            <Icon name="sparkles" className="w-3.5 h-3.5" />
            Plataforma B2B para agencias de viajes
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">
            Vendé más viajes,
            <br />
            <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              con menos fricción.
            </span>
          </h1>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed">
            Omnicanal, CRM, cotizador turístico, propuestas comerciales y analítica.
            Todo el ciclo de venta de tu agencia en una sola suite premium.
          </p>
          <div className="mt-9 flex items-center justify-center gap-3 flex-wrap">
            <Link href="/dashboard" className="btn-gold px-6 py-3 text-base">
              Ver demo de la plataforma
              <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
            <Link href="/ofertas-publicas" className="btn bg-white/10 text-white px-6 py-3 text-base border border-white/15 hover:bg-white/15">
              Explorar ofertas
            </Link>
          </div>
          <div className="mt-10 flex items-center justify-center gap-8 text-sm text-slate-400">
            <span className="flex items-center gap-2"><Icon name="check" className="w-4 h-4 text-emerald-400" /> Sin instalación</span>
            <span className="flex items-center gap-2"><Icon name="check" className="w-4 h-4 text-emerald-400" /> Datos en la nube</span>
            <span className="flex items-center gap-2"><Icon name="check" className="w-4 h-4 text-emerald-400" /> IA incluida</span>
          </div>
        </section>

        {/* Features */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-24">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl bg-white/5 border border-white/10 p-6 hover:bg-white/[0.07] transition-colors">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky2-500/20 to-sky2-500/5 border border-white/10 flex items-center justify-center text-sky2-300 mb-4">
                <Icon name={f.icon} className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-white">{f.title}</h3>
              <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </section>
      </div>

      <footer className="relative border-t border-white/5 py-6 text-center text-xs text-slate-500">
        {AGENCY.name} · Prototipo visual de demostración · {AGENCY.address}
      </footer>
    </div>
  );
}
