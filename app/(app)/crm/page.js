import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHeader } from "@/components/ui";
import KanbanBoard from "@/components/KanbanBoard";

export default function CrmPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="CRM Comercial"
        subtitle="Pipeline de oportunidades · Arrastrá el flujo del lead al cierre"
        breadcrumbs={[{ label: "CRM Comercial" }]}
        actions={
          <Link href="/cotizador/nueva" className="btn-gold">
            <Icon name="calculator" className="w-4 h-4" />
            Crear cotización
          </Link>
        }
      />
      <KanbanBoard />
    </div>
  );
}
