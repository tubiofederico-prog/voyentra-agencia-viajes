import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHeader } from "@/components/ui";
import QuoteBuilder from "@/components/QuoteBuilder";

export default function NuevaCotizacion() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Nueva cotización"
        subtitle="Cargá los servicios y el sistema calcula el precio final automáticamente"
        breadcrumbs={[{ label: "Cotizador", href: "/cotizador" }, { label: "Nueva" }]}
        actions={
          <>
            <Link href="/cotizador/multidestino" className="btn-outline"><Icon name="compass" className="w-4 h-4" />Multidestino</Link>
            <Link href="/cotizador/multiopcion" className="btn-outline"><Icon name="layers" className="w-4 h-4" />Multiopción</Link>
          </>
        }
      />
      <QuoteBuilder />
    </div>
  );
}
