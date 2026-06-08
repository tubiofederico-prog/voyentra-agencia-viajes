import { PageHeader } from "@/components/ui";
import OmnicanalInbox from "@/components/OmnicanalInbox";
import { getConversacion } from "@/lib/data";

export default function ConversacionDetalle({ params }) {
  const conv = getConversacion(params.id);
  return (
    <div className="animate-fade-in">
      <PageHeader
        title={`Conversación · ${conv?.cliente || params.id}`}
        subtitle={conv ? `${conv.canal} · ${conv.destino}` : "Detalle de conversación"}
        breadcrumbs={[{ label: "Omnicanal", href: "/omnicanal" }, { label: conv?.cliente || "Detalle" }]}
      />
      <OmnicanalInbox initialId={params.id} />
    </div>
  );
}
