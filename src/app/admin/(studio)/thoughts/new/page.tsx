import { cms } from "@/lib/cms";
import { createId, nowIso } from "@/lib/id";
import { ThoughtEditor } from "@/components/admin/thought-editor";

export default async function NewThoughtPage() {
  const categories = await cms.listCategories();
  const thought = {
    id: createId("thought"),
    title: "",
    slug: "",
    content: "",
    excerpt: "",
    coverImage: null,
    categoryId: categories[0]?.id || "",
    tags: [],
    publishedAt: nowIso(),
    seoTitle: "",
    seoDescription: "",
    status: "draft" as const,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  return (
    <div>
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">New thought</h1>
      <ThoughtEditor thought={thought} categories={categories} />
    </div>
  );
}
