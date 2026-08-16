import { notFound } from "next/navigation";
import { cms } from "@/lib/cms";
import { ThoughtEditor } from "@/components/admin/thought-editor";

export default async function EditThoughtPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [thought, categories] = await Promise.all([cms.getThoughtById(id), cms.listCategories()]);
  if (!thought) notFound();
  return (
    <div>
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">Edit thought</h1>
      <ThoughtEditor thought={thought} categories={categories} />
    </div>
  );
}
