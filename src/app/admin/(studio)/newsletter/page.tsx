import { NewsletterStudio } from "@/components/admin/newsletter-studio";
import { listNewsletters } from "@/lib/newsletters";
import { countActiveSubscribers } from "@/lib/subscribers";

export default async function NewsletterAdminPage() {
  const [items, subscriberCount] = await Promise.all([listNewsletters(), countActiveSubscribers()]);
  return <NewsletterStudio items={items} subscriberCount={subscriberCount} />;
}
