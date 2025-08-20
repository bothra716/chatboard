"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Edit, Trash2, MessageSquare, Clock, Zap } from "lucide-react"

const welcomeMessages = [
  {
    id: 1,
    name: "New Customer Welcome",
    message:
      "Hi there! 👋 Welcome to Tech Solutions Pro. I'm here to help you with any questions about our services. How can I assist you today?",
    enabled: true,
    trigger: "first_message",
  },
  {
    id: 2,
    name: "Business Hours Welcome",
    message:
      "Hello! Thanks for contacting Tech Solutions Pro. We're currently available to help you. What can I do for you?",
    enabled: true,
    trigger: "business_hours",
  },
]

const awayMessages = [
  {
    id: 1,
    name: "After Hours",
    message:
      "Thanks for your message! We're currently closed but will get back to you during business hours (Mon-Fri, 9 AM - 6 PM). For urgent matters, please call +1 (555) 123-4567.",
    enabled: true,
    schedule: "Outside business hours",
  },
  {
    id: 2,
    name: "Weekend Auto-Reply",
    message: "Hi! We've received your message. Our team will respond on the next business day. Have a great weekend!",
    enabled: false,
    schedule: "Weekends",
  },
]

const quickReplies = [
  {
    id: 1,
    shortcut: "/pricing",
    message:
      "Here are our current pricing options:\n\n💼 Basic Package: $99/month\n🚀 Premium Package: $299/month\n⭐ Enterprise: Custom pricing\n\nWould you like more details about any of these?",
    category: "Sales",
  },
  {
    id: 2,
    shortcut: "/hours",
    message:
      "Our business hours are:\n📅 Monday - Friday: 9:00 AM - 6:00 PM\n📅 Saturday: 10:00 AM - 2:00 PM\n📅 Sunday: Closed\n\nWe typically respond within 1 hour during business hours.",
    category: "Support",
  },
  {
    id: 3,
    shortcut: "/contact",
    message:
      "Here's how you can reach us:\n\n📞 Phone: +1 (555) 123-4567\n📧 Email: contact@techsolutionspro.com\n🌐 Website: www.techsolutionspro.com\n📍 Address: 123 Business District, Tech City",
    category: "Support",
  },
  {
    id: 4,
    shortcut: "/demo",
    message:
      "I'd be happy to schedule a demo for you! 🎯\n\nOur demos typically last 30 minutes and cover:\n✅ Product overview\n✅ Custom features for your business\n✅ Pricing discussion\n\nWhat's your preferred time this week?",
    category: "Sales",
  },
]

export function AutomationManager() {
  const [isAddingReply, setIsAddingReply] = useState(false)
  const [newReply, setNewReply] = useState({
    shortcut: "",
    message: "",
    category: "",
  })

  const handleAddReply = () => {
    if (newReply.shortcut && newReply.message) {
      console.log("Adding quick reply:", newReply)
      setNewReply({ shortcut: "", message: "", category: "" })
      setIsAddingReply(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">Automation & Templates</h2>
        <p className="text-muted-foreground">Set up automated responses and quick reply templates</p>
      </div>

      <Tabs defaultValue="welcome" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="welcome">Welcome Messages</TabsTrigger>
          <TabsTrigger value="away">Away Messages</TabsTrigger>
          <TabsTrigger value="quick">Quick Replies</TabsTrigger>
          <TabsTrigger value="keywords">Keywords</TabsTrigger>
        </TabsList>

        {/* Welcome Messages */}
        <TabsContent value="welcome" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Welcome Messages</h3>
              <p className="text-sm text-muted-foreground">Automatically greet new customers</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Welcome Message
            </Button>
          </div>

          <div className="grid gap-4">
            {welcomeMessages.map((message) => (
              <Card key={message.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-medium">{message.name}</h4>
                        <Badge variant="secondary">{message.trigger}</Badge>
                        <Switch checked={message.enabled} />
                      </div>
                      <p className="text-sm text-muted-foreground bg-muted p-3 rounded-md">{message.message}</p>
                    </div>
                    <div className="flex gap-1 ml-4">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Away Messages */}
        <TabsContent value="away" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Away Messages</h3>
              <p className="text-sm text-muted-foreground">Auto-reply when you're unavailable</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Away Message
            </Button>
          </div>

          <div className="grid gap-4">
            {awayMessages.map((message) => (
              <Card key={message.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <h4 className="font-medium">{message.name}</h4>
                        <Badge variant="outline">{message.schedule}</Badge>
                        <Switch checked={message.enabled} />
                      </div>
                      <p className="text-sm text-muted-foreground bg-muted p-3 rounded-md">{message.message}</p>
                    </div>
                    <div className="flex gap-1 ml-4">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Quick Replies */}
        <TabsContent value="quick" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Quick Replies</h3>
              <p className="text-sm text-muted-foreground">Pre-written responses for common questions</p>
            </div>
            <Dialog open={isAddingReply} onOpenChange={setIsAddingReply}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Quick Reply
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Add Quick Reply</DialogTitle>
                  <DialogDescription>Create a new quick reply template</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="shortcut">Shortcut (e.g., /pricing)</Label>
                    <Input
                      id="shortcut"
                      value={newReply.shortcut}
                      onChange={(e) => setNewReply({ ...newReply, shortcut: e.target.value })}
                      placeholder="/shortcut"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      value={newReply.category}
                      onChange={(e) => setNewReply({ ...newReply, category: e.target.value })}
                      placeholder="e.g., Sales, Support"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      value={newReply.message}
                      onChange={(e) => setNewReply({ ...newReply, message: e.target.value })}
                      placeholder="Enter your reply message"
                      rows={4}
                    />
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleAddReply} className="flex-1">
                      Add Reply
                    </Button>
                    <Button variant="outline" onClick={() => setIsAddingReply(false)} className="flex-1">
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {quickReplies.map((reply) => (
              <Card key={reply.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <MessageSquare className="h-4 w-4 text-primary" />
                        <code className="bg-muted px-2 py-1 rounded text-sm font-mono">{reply.shortcut}</code>
                        <Badge variant="secondary">{reply.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground bg-muted p-3 rounded-md whitespace-pre-wrap">
                        {reply.message}
                      </p>
                    </div>
                    <div className="flex gap-1 ml-4">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Keywords */}
        <TabsContent value="keywords" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Keyword Auto-Responses</h3>
              <p className="text-sm text-muted-foreground">Automatically respond to specific keywords</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Keyword Rule
            </Button>
          </div>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Zap className="h-4 w-4 text-primary" />
                    <h4 className="font-medium">Pricing Keywords</h4>
                    <Badge variant="secondary">price, cost, pricing, how much</Badge>
                    <Switch checked={true} />
                  </div>
                  <p className="text-sm text-muted-foreground bg-muted p-3 rounded-md">
                    I'd be happy to help with pricing information! Our packages start at $99/month. Would you like me to
                    send you our detailed pricing guide?
                  </p>
                </div>
                <div className="flex gap-1 ml-4">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Zap className="h-4 w-4 text-primary" />
                    <h4 className="font-medium">Support Keywords</h4>
                    <Badge variant="secondary">help, support, problem, issue</Badge>
                    <Switch checked={true} />
                  </div>
                  <p className="text-sm text-muted-foreground bg-muted p-3 rounded-md">
                    I'm here to help! Please describe the issue you're experiencing and I'll connect you with our
                    support team right away.
                  </p>
                </div>
                <div className="flex gap-1 ml-4">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
