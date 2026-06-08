import { PageHeader } from "@/components/ui";
import OmnicanalInbox from "@/components/OmnicanalInbox";

export default function CerradasPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Conversaciones cerradas"
        subtitle="Historial de atenciones finalizadas"
        breadcrumbs={[{ label: "Omnicanal", href: "/omnicanal" }, { label: "Cerradas" }]}
      />
      <OmnicanalInbox onlyClosed />
    </div>
  );
}
