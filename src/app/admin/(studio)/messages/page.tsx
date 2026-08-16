import { listVisitorMessages } from "@/lib/messages";
import { MessagesList } from "@/components/admin/messages-list";

export default async function MessagesPage() {
  return <MessagesList messages={await listVisitorMessages()} />;
}
