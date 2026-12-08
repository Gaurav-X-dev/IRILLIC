import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { z } from "zod";
import { ContentManager } from "@/components/admin/content-manager";
import { PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { hasPermission } from "@/lib/rbac";
import { cmsService } from "@/services/cms.service";

export default async function ProductEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [admin, { id }] = await Promise.all([requireAdmin(), params]);
  if (!hasPermission(admin.role, "content:write")) notFound();

  const creating = id === "new";
  if (!creating && !z.uuid().safeParse(id).success) notFound();
  const row = creating ? null : await cmsService.byId("product", id);
  if (!creating && !row) notFound();

  return (
    <div className="space-y-5">
      <Link
        href="/dashboard/products"
        className="inline-flex items-center gap-2 text-sm font-semibold text-ad-accent hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to product catalogue
      </Link>
      <PageHeader
        eyebrow="Product catalogue"
        title={row?.title ?? "Add product"}
        description="Manage the product card, documents and publication settings."
      />
      <ContentManager
        key={id}
        type="product"
        initialRows={[]}
        productEditor={{ row }}
      />
    </div>
  );
}
