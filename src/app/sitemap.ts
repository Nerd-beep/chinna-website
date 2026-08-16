import { siteUrl } from "@/lib/env";
import { getPublishedThoughts } from "@/lib/cms";

export default async function sitemap() {
  const thoughts = await getPublishedThoughts();
  const base = siteUrl();
  const staticRoutes = ["", "/about", "/ventures", "/thoughts", "/speaking", "/contact", "/newsletter", "/media"].map(
    (path) => ({ url: `${base}${path}`, lastModified: new Date() })
  );
  return [
    ...staticRoutes,
    ...thoughts.map((t) => ({
      url: `${base}/thoughts/${t.slug}`,
      lastModified: new Date(t.updatedAt),
    })),
  ];
}
