"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, ImageIcon, Camera, Eye, MoreVertical, Clock } from "lucide-react"

const businessStatuses = [
  {
    id: 1,
    type: "image",
    content: "Excited to announce our new premium software package! 🚀",
    media: "/status-announcement.png",
    timestamp: "2 hours ago",
    views: 45,
    active: true,
  },
  {
    id: 2,
    type: "text",
    content: "We're now offering 24/7 customer support! Reach out anytime for assistance.",
    timestamp: "6 hours ago",
    views: 32,
    active: true,
  },
  {
    id: 3,
    type: "image",
    content: "Behind the scenes at our development team working on exciting new features!",
    media: "/team-working.png",
    timestamp: "1 day ago",
    views: 78,
    active: false,
  },
]

export function StatusManager() {
  const [isCreatingStatus, setIsCreatingStatus] = useState(false)
  const [newStatus, setNewStatus] = useState({
    content: "",
    type: "text",
  })

  const handleCreateStatus = () => {
    if (newStatus.content.trim()) {
      console.log("Creating status:", newStatus)
      setNewStatus({ content: "", type: "text" })
      setIsCreatingStatus(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Business Status</h2>
          <p className="text-muted-foreground">Share updates with your customers</p>
        </div>
        <Dialog open={isCreatingStatus} onOpenChange={setIsCreatingStatus}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Status
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Status</DialogTitle>
              <DialogDescription>Share an update with your customers</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Textarea
                  placeholder="What's happening with your business?"
                  value={newStatus.content}
                  onChange={(e) => setNewStatus({ ...newStatus, content: e.target.value })}
                  rows={4}
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <ImageIcon className="h-4 w-4 mr-2" />
                  Add Photo
                </Button>
                <Button variant="outline" size="sm">
                  <Camera className="h-4 w-4 mr-2" />
                  Take Photo
                </Button>
              </div>
              <div className="flex gap-2 pt-4">
                <Button onClick={handleCreateStatus} className="flex-1">
                  Post Status
                </Button>
                <Button variant="outline" onClick={() => setIsCreatingStatus(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Current Status */}
      <Card>
        <CardHeader>
          <CardTitle>Your Current Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 ring-2 ring-primary">
              <AvatarImage src="/business-owner.png" />
              <AvatarFallback>TS</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="font-semibold">Tech Solutions Pro</h3>
              <p className="text-sm text-muted-foreground">
                {businessStatuses.filter((s) => s.active).length} active status updates
              </p>
            </div>
            <Button variant="outline">View All</Button>
          </div>
        </CardContent>
      </Card>

      {/* Status History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Status Updates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {businessStatuses.map((status) => (
              <div key={status.id} className="flex items-start gap-4 p-4 border border-border rounded-lg">
                {status.media && (
                  <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-sm mb-2">{status.content}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {status.timestamp}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {status.views} views
                    </div>
                    <Badge variant={status.active ? "default" : "secondary"}>
                      {status.active ? "Active" : "Expired"}
                    </Badge>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
