"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageSquare, Zap } from "lucide-react"

const quickReplies = [
  {
    id: 1,
    shortcut: "/pricing",
    preview: "Here are our current pricing options...",
    category: "Sales",
  },
  {
    id: 2,
    shortcut: "/hours",
    preview: "Our business hours are Monday - Friday...",
    category: "Support",
  },
  {
    id: 3,
    shortcut: "/contact",
    preview: "Here's how you can reach us...",
    category: "Support",
  },
  {
    id: 4,
    shortcut: "/demo",
    preview: "I'd be happy to schedule a demo...",
    category: "Sales",
  },
]

interface QuickRepliesPanelProps {
  onSelectReply: (message: string) => void
}

export function QuickRepliesPanel({ onSelectReply }: QuickRepliesPanelProps) {
  const handleReplyClick = (shortcut: string) => {
    const reply = quickReplies.find((r) => r.shortcut === shortcut)
    if (reply) {
      // In a real app, you'd fetch the full message from your backend
      const fullMessages: Record<string, string> = {
        "/pricing":
          "Here are our current pricing options:\n\n💼 Basic Package: $99/month\n🚀 Premium Package: $299/month\n⭐ Enterprise: Custom pricing\n\nWould you like more details about any of these?",
        "/hours":
          "Our business hours are:\n📅 Monday - Friday: 9:00 AM - 6:00 PM\n📅 Saturday: 10:00 AM - 2:00 PM\n📅 Sunday: Closed\n\nWe typically respond within 1 hour during business hours.",
        "/contact":
          "Here's how you can reach us:\n\n📞 Phone: +1 (555) 123-4567\n📧 Email: contact@techsolutionspro.com\n🌐 Website: www.techsolutionspro.com\n📍 Address: 123 Business District, Tech City",
        "/demo":
          "I'd be happy to schedule a demo for you! 🎯\n\nOur demos typically last 30 minutes and cover:\n✅ Product overview\n✅ Custom features for your business\n✅ Pricing discussion\n\nWhat's your preferred time this week?",
      }
      onSelectReply(fullMessages[shortcut] || reply.preview)
    }
  }

  return (
    <Card className="w-80 border-l border-border">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-sm">Quick Replies</h3>
        </div>

        <ScrollArea className="h-96">
          <div className="space-y-2">
            {quickReplies.map((reply) => (
              <Button
                key={reply.id}
                variant="ghost"
                className="w-full justify-start h-auto p-3 text-left"
                onClick={() => handleReplyClick(reply.shortcut)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <MessageSquare className="h-3 w-3 text-primary" />
                    <code className="text-xs font-mono">{reply.shortcut}</code>
                    <Badge variant="secondary" className="text-xs">
                      {reply.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{reply.preview}</p>
                </div>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
