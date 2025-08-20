"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Camera, MapPin, Phone, Mail, Globe, Save, QrCode, Upload, Map } from "lucide-react"

export function BusinessProfileForm() {
  const [businessData, setBusinessData] = useState({
    name: "Tech Solutions Pro",
    description: "We provide cutting-edge technology solutions for modern businesses.",
    aboutUs:
      "Founded in 2020, Tech Solutions Pro has been at the forefront of digital transformation. Our team of experienced developers and consultants work closely with businesses to deliver innovative solutions that drive growth and efficiency. We believe in building long-term partnerships with our clients and providing exceptional support throughout their digital journey.",
    category: "Technology",
    address: "123 Business District, Tech City, TC 12345",
    phone: "+91 98765 43210",
    email: "contact@techsolutionspro.com",
    website: "www.techsolutionspro.com",
    upiId: "techsolutions@paytm",
    businessHours: {
      monday: { open: "09:00", close: "18:00", isOpen: true },
      tuesday: { open: "09:00", close: "18:00", isOpen: true },
      wednesday: { open: "09:00", close: "18:00", isOpen: true },
      thursday: { open: "09:00", close: "18:00", isOpen: true },
      friday: { open: "09:00", close: "18:00", isOpen: true },
      saturday: { open: "10:00", close: "16:00", isOpen: true },
      sunday: { open: "10:00", close: "16:00", isOpen: false },
    },
  })

  const [qrCode, setQrCode] = useState<string | null>("/upi-qr-code.png")

  const handleSave = () => {
    console.log("Saving business profile:", businessData)
  }

  const handleQrUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setQrCode(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const generateQrCode = () => {
    setQrCode(`/placeholder.svg?height=200&width=200&query=UPI QR Code for ${businessData.upiId}`)
  }

  const dayNames = {
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    saturday: "Saturday",
    sunday: "Sunday",
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardHeader>
          <CardTitle>Business Information</CardTitle>
          <CardDescription>Manage your business profile that customers will see</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Profile Picture */}
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src="/business-logo.png" />
              <AvatarFallback className="text-lg">TS</AvatarFallback>
            </Avatar>
            <div>
              <Button variant="outline" size="sm">
                <Camera className="h-4 w-4 mr-2" />
                Change Photo
              </Button>
              <p className="text-sm text-muted-foreground mt-1">JPG, PNG up to 2MB</p>
            </div>
          </div>

          {/* Business Name */}
          <div className="space-y-2">
            <Label htmlFor="businessName">Business Name</Label>
            <Input
              id="businessName"
              value={businessData.name}
              onChange={(e) => setBusinessData({ ...businessData, name: e.target.value })}
            />
          </div>

          {/* Short Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Short Description</Label>
            <Textarea
              id="description"
              rows={2}
              value={businessData.description}
              onChange={(e) => setBusinessData({ ...businessData, description: e.target.value })}
              placeholder="Brief description of your business..."
            />
          </div>

          {/* About Us */}
          <div className="space-y-2">
            <Label htmlFor="aboutUs">About Us</Label>
            <Textarea
              id="aboutUs"
              rows={6}
              value={businessData.aboutUs}
              onChange={(e) => setBusinessData({ ...businessData, aboutUs: e.target.value })}
              placeholder="Tell your story, mission, and what makes your business unique..."
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              value={businessData.category}
              onChange={(e) => setBusinessData({ ...businessData, category: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
          <CardDescription>How customers can reach your business</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="address">
              <MapPin className="h-4 w-4 inline mr-2" />
              Address
            </Label>
            <Input
              id="address"
              value={businessData.address}
              onChange={(e) => setBusinessData({ ...businessData, address: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">
              <Phone className="h-4 w-4 inline mr-2" />
              Phone Number
            </Label>
            <Input
              id="phone"
              value={businessData.phone}
              onChange={(e) => setBusinessData({ ...businessData, phone: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">
              <Mail className="h-4 w-4 inline mr-2" />
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={businessData.email}
              onChange={(e) => setBusinessData({ ...businessData, email: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="website">
              <Globe className="h-4 w-4 inline mr-2" />
              Website
            </Label>
            <Input
              id="website"
              value={businessData.website}
              onChange={(e) => setBusinessData({ ...businessData, website: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Location & Map */}
      <Card>
        <CardHeader>
          <CardTitle>Location & Map</CardTitle>
          <CardDescription>Help customers find your business location</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted rounded-lg p-6 text-center">
            <Map className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground mb-4">Interactive map showing your business location</p>
            <div className="bg-background rounded border p-4">
              <p className="font-medium">{businessData.name}</p>
              <p className="text-sm text-muted-foreground">{businessData.address}</p>
            </div>
            <Button variant="outline" className="mt-4 bg-transparent">
              <MapPin className="h-4 w-4 mr-2" />
              Update Location
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* UPI Payment */}
      <Card>
        <CardHeader>
          <CardTitle>UPI Payment</CardTitle>
          <CardDescription>Enable customers to pay via UPI</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="upiId">UPI ID</Label>
            <Input
              id="upiId"
              value={businessData.upiId}
              onChange={(e) => setBusinessData({ ...businessData, upiId: e.target.value })}
              placeholder="yourname@paytm"
            />
          </div>

          <div className="space-y-4">
            <Label>UPI QR Code</Label>
            <div className="flex items-start gap-4">
              <div className="border rounded-lg p-4 bg-background">
                {qrCode ? (
                  <img src={qrCode || "/placeholder.svg"} alt="UPI QR Code" className="w-32 h-32" />
                ) : (
                  <div className="w-32 h-32 bg-muted rounded flex items-center justify-center">
                    <QrCode className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <Button onClick={generateQrCode} variant="outline">
                  <QrCode className="h-4 w-4 mr-2" />
                  Generate QR Code
                </Button>
                <div>
                  <input type="file" accept="image/*" onChange={handleQrUpload} className="hidden" id="qr-upload" />
                  <Button variant="outline" asChild>
                    <label htmlFor="qr-upload" className="cursor-pointer">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload QR Code
                    </label>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Business Hours */}
      <Card>
        <CardHeader>
          <CardTitle>Business Hours</CardTitle>
          <CardDescription>Set your operating hours for each day</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(businessData.businessHours).map(([day, hours]) => (
            <div key={day} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Switch
                  checked={hours.isOpen}
                  onCheckedChange={(checked) =>
                    setBusinessData({
                      ...businessData,
                      businessHours: {
                        ...businessData.businessHours,
                        [day]: { ...hours, isOpen: checked },
                      },
                    })
                  }
                />
                <span className="font-medium w-20">{dayNames[day as keyof typeof dayNames]}</span>
              </div>
              {hours.isOpen ? (
                <div className="flex items-center gap-2">
                  <Input
                    type="time"
                    value={hours.open}
                    onChange={(e) =>
                      setBusinessData({
                        ...businessData,
                        businessHours: {
                          ...businessData.businessHours,
                          [day]: { ...hours, open: e.target.value },
                        },
                      })
                    }
                    className="w-24"
                  />
                  <span className="text-muted-foreground">to</span>
                  <Input
                    type="time"
                    value={hours.close}
                    onChange={(e) =>
                      setBusinessData({
                        ...businessData,
                        businessHours: {
                          ...businessData.businessHours,
                          [day]: { ...hours, close: e.target.value },
                        },
                      })
                    }
                    className="w-24"
                  />
                </div>
              ) : (
                <span className="text-muted-foreground">Closed</span>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Verification Status */}
      <Card>
        <CardHeader>
          <CardTitle>Verification Status</CardTitle>
          <CardDescription>Build trust with customers through business verification</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Badge variant="secondary">Unverified</Badge>
              <span className="text-sm text-muted-foreground">Verify your business to get a green checkmark</span>
            </div>
            <Button variant="outline">Start Verification</Button>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  )
}
