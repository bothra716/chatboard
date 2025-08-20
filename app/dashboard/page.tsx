import { ChatInterface } from "@/components/chat-interface"
import { ConversationList } from "@/components/conversation-list"
import { BusinessHeader } from "@/components/business-header"

export default function DashboardPage() {
  return (
    <div className="h-screen bg-background flex flex-col">
      <BusinessHeader />
      <div className="flex-1 flex overflow-hidden">
        <ConversationList />
        <ChatInterface />
      </div>
    </div>
  )
}
