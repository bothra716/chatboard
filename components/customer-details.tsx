"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Phone, Mail, Calendar, MessageCircle, DollarSign, Edit, Save, Tag, Clock } from "lucide-react"

interface Customer {
  id: number
  name: string
  phone: string
  email: string
  avatar: string
  lastMessage: string
  lastContact: string
  totalMessages: number
  status: string
  tags: string[]
  source: string
  value: number
  notes: string
}

interface CustomerDetailsProps {
  customer: Customer
}

const conversationHistory = [
  {
    id: 1,
    date: "Today",
    messages: [
      {
        time: "10:30 AM",
        sender: "customer",
        content: "Hi! I'm interested in your products. Can you tell me more about pricing?",
      },
      {
        time: "10:32 AM",
        sender: "business",
        content: "Hello Sarah! Thank you for your interest. I'd be happy to help you with pricing information.",
      },
      {
        time: "10:35 AM",
        sender: "customer",
        content: "I'm looking at your premium package and wondering about bulk discounts.",
      },
    ],
  },
  {
    id: 2,
    date: "Yesterday",
    messages: [
      { time: "2:15 PM", sender: "customer", content: "Do you have any case studies I can review?" },
      {
        time: "2:20 PM",
        sender: "business",
        content: "I'll send you some relevant case studies that match your industry.",
      },
    ],
  },
  {
    id: 3,
    date: "2 days ago",
    messages: [
      { time: "11:00 AM", sender: "customer", content: "I found your website through Google. Can we schedule a call?" },
      {
        time: "11:05 AM",
        sender: "business",
        content: "Welcome! I'd be happy to schedule a call. What times work best for you?",
      },
    ],
  },
]

export function CustomerDetails({ customer }: CustomerDetailsProps) {
  return (
    <div className="space-y-6">
      {/* Customer Header */}
      <div className="flex items-start gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={customer.avatar || "/placeholder.svg"} />
          <AvatarFallback className="text-lg">
            {customer.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-bold">{customer.name}</h2>
            <Badge
              className={
                customer.status === "customer"
                  ? "bg-blue-100 text-blue-800"
                  : customer.status === "active"
                    ? "bg-green-100 text-green-800"
                    : customer.status === "lead"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800"
              }
            >
              {customer.status}
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Phone className="h-4 w-4" />
              {customer.phone}
            </div>
            <div className="flex items-center gap-1">
              <Mail className="h-4 w-4" />
              {customer.email}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Last contact: {customer.lastContact}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {customer.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="conversations">Conversations</TabsTrigger>
          <TabsTrigger value="notes">Notes & Tags</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Total Messages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{customer.totalMessages}</div>
                <p className="text-xs text-muted-foreground">Across all conversations</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Customer Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${customer.value}</div>
                <p className="text-xs text-muted-foreground">Total purchase value</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Source
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{customer.source}</div>
                <p className="text-xs text-muted-foreground">How they found us</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customerName">Full Name</Label>
                  <Input id="customerName" value={customer.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerPhone">Phone Number</Label>
                  <Input id="customerPhone" value={customer.phone} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="customerEmail">Email Address</Label>
                <Input id="customerEmail" value={customer.email} />
              </div>
              <div className="flex justify-end">
                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conversations" className="space-y-4">
          <ScrollArea className="h-96">
            <div className="space-y-6">
              {conversationHistory.map((day) => (
                <div key={day.id}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-px bg-border flex-1" />
                    <span className="text-sm text-muted-foreground bg-background px-2">{day.date}</span>
                    <div className="h-px bg-border flex-1" />
                  </div>
                  <div className="space-y-3">
                    {day.messages.map((message, index) => (
                      <div
                        key={index}
                        className={`flex gap-2 ${message.sender === "business" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[70%] rounded-lg p-3 ${
                            message.sender === "business"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          <span className="text-xs opacity-70 mt-1 block">{message.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="notes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Edit className="h-4 w-4" />
                Customer Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea placeholder="Add notes about this customer..." value={customer.notes} rows={4} />
              <Button>
                <Save className="h-4 w-4 mr-2" />
                Save Notes
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Tag className="h-4 w-4" />
                Tags
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {customer.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="cursor-pointer">
                    {tag} ×
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input placeholder="Add new tag..." />
                <Button>Add Tag</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <div className="h-2 w-2 bg-green-500 rounded-full" />
                  <span className="text-muted-foreground">2 min ago</span>
                  <span>Sent message about pricing inquiry</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="h-2 w-2 bg-blue-500 rounded-full" />
                  <span className="text-muted-foreground">15 min ago</span>
                  <span>Viewed product catalog</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="h-2 w-2 bg-yellow-500 rounded-full" />
                  <span className="text-muted-foreground">1 hour ago</span>
                  <span>Tagged as "VIP Customer"</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="h-2 w-2 bg-purple-500 rounded-full" />
                  <span className="text-muted-foreground">Yesterday</span>
                  <span>First contact via website form</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
