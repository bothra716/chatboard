"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus, MoreVertical } from "lucide-react"
import { cn } from "@/lib/utils"

const conversations = [
  {
    id: 1,
    name: "Sarah Johnson",
    lastMessage: "Hi! I'm interested in your products. Can you tell me more about pricing?",
    timestamp: "2 min ago",
    unread: 2,
    avatar: "/woman-customer-browsing.png",
    online: true,
  },
  {
    id: 2,
    name: "Mike Chen",
    lastMessage: "Thank you for the quick response! I'll place my order today.",
    timestamp: "15 min ago",
    unread: 0,
    avatar: "/man-customer.png",
    online: false,
  },
  {
    id: 3,
    name: "Emma Wilson",
    lastMessage: "Is this item still available? I need it urgently.",
    timestamp: "1 hour ago",
    unread: 1,
    avatar: "/woman-customer-2.png",
    online: true,
  },
  {
    id: 4,
    name: "David Rodriguez",
    lastMessage: "Perfect! The delivery was on time. Great service!",
    timestamp: "3 hours ago",
    unread: 0,
    avatar: "/man-customer-2.png",
    online: false,
  },
  {
    id: 5,
    name: "Lisa Park",
    lastMessage: "Can I get a discount for bulk orders?",
    timestamp: "Yesterday",
    unread: 3,
    avatar: "/woman-customer-3.png",
    online: true,
  },
]

export function ConversationList() {
  const [selectedConversation, setSelectedConversation] = useState(1)

  return (
    <div className="w-80 border-r border-border bg-card flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-foreground">Conversations</h2>
          <Button size="sm" variant="ghost">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2">
          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors",
                selectedConversation === conversation.id && "bg-muted",
              )}
              onClick={() => setSelectedConversation(conversation.id)}
            >
              <div className="relative">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={conversation.avatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {conversation.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                {conversation.online && (
                  <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 border-2 border-background rounded-full" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-medium text-foreground truncate">{conversation.name}</h3>
                  <span className="text-xs text-muted-foreground">{conversation.timestamp}</span>
                </div>
                <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
              </div>

              <div className="flex flex-col items-end gap-1">
                {conversation.unread > 0 && (
                  <Badge variant="default" className="h-5 w-5 p-0 flex items-center justify-center text-xs">
                    {conversation.unread}
                  </Badge>
                )}
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <MoreVertical className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
