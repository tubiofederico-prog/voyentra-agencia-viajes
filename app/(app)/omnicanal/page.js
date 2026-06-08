import Link from "next/link";
import Icon from "@/components/Icon";
import { PageHeader } from "@/components/ui";
import OmnicanalInbox from "@/components/OmnicanalInbox";

export default function OmnicanalPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Bandeja Omnicanal"
        subtitle="Todas tus conversaciones de WhatsApp, Instagram, Facebook y Web en un solo lugar"
        breadcrumbs={[{ label: "Omnicanal" }]}
        actions={
          <Link href="/omnicanal/cerradas" className="btn-outline">
            <Icon name="checkCircle" className="w-4 h-4" />
            Conversaciones cerradas
          </Link>
        }
      />
      <OmnicanalInbox />
    </div>
  );
}
