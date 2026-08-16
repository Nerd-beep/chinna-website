import { notFound } from "next/navigation";
import { cms } from "@/lib/cms";
import { VentureEditor } from "@/components/admin/venture-editor";

export default async function EditVenture({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const venture = (await cms.listVentures()).find((v) => v.id === id);
  if (!venture) notFound();
  return (
    <div>
      <h1 className="mb-6 text-3xl font-semibold">Edit venture</h1>
      <VentureEditor venture={venture} />
    </div>
  );
}
