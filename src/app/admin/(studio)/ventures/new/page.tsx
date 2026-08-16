import { createId, nowIso } from "@/lib/id";
import { VentureEditor } from "@/components/admin/venture-editor";

export default function NewVenture() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-semibold">New venture</h1>
      <VentureEditor
        venture={{
          id: createId("venture"),
          name: "",
          slug: "",
          role: "",
          description: "",
          category: "",
          websiteUrl: "",
          startYear: null,
          status: "building",
          logoUrl: null,
          heroImage: null,
          gallery: [],
          featured: false,
          sortOrder: 99,
          createdAt: nowIso(),
          updatedAt: nowIso(),
        }}
      />
    </div>
  );
}
