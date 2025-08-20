"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { QuickRepliesPanel } from "@/components/quick-replies-panel"
import { MediaUpload } from "@/components/media-upload"
import {
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  Phone,
  Video,
  Zap,
  ImageIcon,
  File,
  Download,
  Package,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const messages = [
  {
    id: 1,
    content: "Hi! I'm interested in your products. Can you tell me more about pricing?",
    sender: "customer",
    timestamp: "10:30 AM",
    status: "delivered",
    type: "text",
  },
  {
    id: 2,
    content:
      "Hello Sarah! Thank you for your interest. I'd be happy to help you with pricing information. What specific products are you looking at?",
    sender: "business",
    timestamp: "10:32 AM",
    status: "read",
    type: "text",
  },
  {
    id: 3,
    content: "I'm looking at your premium package and wondering about bulk discounts.",
    sender: "customer",
    timestamp: "10:35 AM",
    status: "delivered",
    type: "text",
  },
  {
    id: 4,
    content: "",
    sender: "business",
    timestamp: "10:36 AM",
    status: "read",
    type: "image",
    media: {
      type: "image",
      url: "/pricing-chart.png",
      name: "Premium Package Pricing",
    },
  },
  {
    id: 5,
    content:
      "Great choice! For our premium package, we offer:\n• 10% off for 5+ items\n• 15% off for 10+ items\n• 20% off for 20+ items\n\nHow many units are you considering?",
    sender: "business",
    timestamp: "10:37 AM",
    status: "read",
    type: "text",
  },
  {
    id: 6,
    content: "That sounds perfect! I need about 15 units. Can you send me a quote?",
    sender: "customer",
    timestamp: "10:40 AM",
    status: "delivered",
    type: "text",
  },
  {
    id: 7,
    content: "",
    sender: "business",
    timestamp: "10:42 AM",
    status: "read",
    type: "document",
    media: {
      type: "document",
      url: "/quote-document.pdf",
      name: "Premium Package Quote - 15 Units.pdf",
      size: "245 KB",
    },
  },
]

// Sample catalog products for sharing
const catalogProducts = [
  {
    id: 1,
    name: "Premium Software Package",
    price: 2999,
    gstRate: 18,
    image: "/software-package.png",
    description: "Complete business software solution with premium support",
  },
  {
    id: 2,
    name: "Business Consultation",
    price: 1500,
    gstRate: 18,
    image: "/consultation-service.png",
    description: "Expert business consultation and strategy planning",
  },
  {
    id: 3,
    name: "Cloud Migration Service",
    price: 4999,
    gstRate: 18,
    image: "/cloud-migration.png",
    description: "Complete cloud infrastructure migration and setup",
  },
]

export function ChatInterface() {
  const [newMessage, setNewMessage] = useState("")
  const [showQuickReplies, setShowQuickReplies] = useState(false)
  const [showMediaUpload, setShowMediaUpload] = useState(false)
  const [showCatalogShare, setShowCatalogShare] = useState(false)

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      console.log("Sending message:", newMessage)
      setNewMessage("")
    }
  }

  const handleQuickReply = (message: string) => {
    setNewMessage(message)
    setShowQuickReplies(false)
  }

  const handleMediaUpload = (files: File[]) => {
    console.log("Uploading files:", files)
    setShowMediaUpload(false)
  }

  const handleShareProduct = (product: any) => {
    const gstAmount = (product.price * product.gstRate) / 100
    const totalPrice = product.price + gstAmount
    const productMessage = `🛍️ *${product.name}*\n\n${product.description}\n\n💰 *Pricing:*\nBase Price: ₹${product.price}\nGST (${product.gstRate}%): ₹${gstAmount}\n*Total: ₹${totalPrice}*\n\nInterested? Let me know!`
    setNewMessage(productMessage)
    setShowCatalogShare(false)
  }

  const renderMessage = (message: any) => {
    if (message.type === "image") {
      return (
        <div className="space-y-2">
          <div className="relative bg-muted rounded-lg overflow-hidden max-w-xs">
            <div className="aspect-video bg-muted flex items-center justify-center">
              <ImageIcon className="h-12 w-12 text-muted-foreground" />
            </div>
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
              <Button variant="secondary" size="sm">
                View Full Size
              </Button>
            </div>
          </div>
          {message.media?.name && <p className="text-xs text-muted-foreground">{message.media.name}</p>}
        </div>
      )
    }

    if (message.type === "document") {
      return (
        <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg max-w-xs">
          <File className="h-8 w-8 text-blue-500" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{message.media?.name}</p>
            <p className="text-xs text-muted-foreground">{message.media?.size}</p>
          </div>
          <Button variant="ghost" size="sm">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      )
    }

    return <p className="text-sm whitespace-pre-wrap">{message.content}</p>
  }

  return (
    <div className="flex-1 flex bg-background h-full">
      <div className="flex-1 flex flex-col h-full">
        {/* Chat Header */}
        <div className="border-b border-border bg-card p-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src="/woman-customer-browsing.png" />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-foreground">Sarah Johnson</h3>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-green-500 rounded-full" />
                  <span className="text-sm text-muted-foreground">Online</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Phone className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Video className="h-4 w-4" />
              </Button>
              <Button
                variant={showQuickReplies ? "default" : "ghost"}
                size="sm"
                onClick={() => setShowQuickReplies(!showQuickReplies)}
              >
                <Zap className="h-4 w-4" />
              </Button>
              <Button
                variant={showCatalogShare ? "default" : "ghost"}
                size="sm"
                onClick={() => setShowCatalogShare(!showCatalogShare)}
              >
                <Package className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn("flex gap-2 max-w-[70%]", message.sender === "business" ? "ml-auto" : "mr-auto")}
                >
                  {message.sender === "customer" && (
                    <Avatar className="h-8 w-8 mt-1 flex-shrink-0">
                      <AvatarImage src="/woman-customer-browsing.png" />
                      <AvatarFallback>SJ</AvatarFallback>
                    </Avatar>
                  )}

                  <div
                    className={cn(
                      "rounded-lg p-3 max-w-full",
                      message.sender === "business"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {renderMessage(message)}
                    <div className="flex items-center justify-between mt-2 gap-2">
                      <span className="text-xs opacity-70">{message.timestamp}</span>
                      {message.sender === "business" && (
                        <Badge variant="secondary" className="text-xs">
                          {message.status}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Message Input */}
        <div className="border-t border-border bg-card p-4 flex-shrink-0">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setShowMediaUpload(true)}>
              <Paperclip className="h-4 w-4" />
            </Button>

            <div className="flex-1 relative">
              <Input
                placeholder="Type a message or use /shortcuts..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="pr-10"
              />
              <Button variant="ghost" size="sm" className="absolute right-1 top-1/2 transform -translate-y-1/2">
                <Smile className="h-4 w-4" />
              </Button>
            </div>

            <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {showQuickReplies && <QuickRepliesPanel onSelectReply={handleQuickReply} />}

      {/* Catalog Sharing Panel */}
      {showCatalogShare && (
        <div className="w-80 border-l border-border bg-card flex flex-col">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="font-semibold">Share Catalog</h3>
            <Button variant="ghost" size="sm" onClick={() => setShowCatalogShare(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-3">
              {catalogProducts.map((product) => {
                const gstAmount = (product.price * product.gstRate) / 100
                const totalPrice = product.price + gstAmount
                return (
                  <Card key={product.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-3">
                      <div className="flex gap-3">
                        <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                          <Package className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm truncate">{product.name}</h4>
                          <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{product.description}</p>
                          <div className="text-xs space-y-1">
                            <div className="flex justify-between">
                              <span>Base Price:</span>
                              <span>₹{product.price}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>GST ({product.gstRate}%):</span>
                              <span>₹{gstAmount}</span>
                            </div>
                            <div className="flex justify-between font-semibold">
                              <span>Total:</span>
                              <span>₹{totalPrice}</span>
                            </div>
                          </div>
                          <Button size="sm" className="w-full mt-2" onClick={() => handleShareProduct(product)}>
                            Share Product
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </ScrollArea>
        </div>
      )}

      <MediaUpload isOpen={showMediaUpload} onClose={() => setShowMediaUpload(false)} onUpload={handleMediaUpload} />
    </div>
  )
}
