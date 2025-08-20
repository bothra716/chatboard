"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Edit, Trash2, ImageIcon, DollarSign, Package, Upload, X } from "lucide-react"

const sampleProducts = [
  {
    id: 1,
    name: "Premium Software Package",
    description: "Complete business software solution with CRM, inventory management, and analytics dashboard.",
    price: 24999.99,
    gstRate: 18, // Added GST rate field
    category: "Software",
    images: ["/software-package.png"],
    packagingDetails: "Digital download with installation guide",
    moq: 1,
    inStock: true,
  },
  {
    id: 2,
    name: "IT Consultation Service",
    description: "Professional IT consulting for digital transformation and system optimization.",
    price: 12500.0,
    gstRate: 18, // Added GST rate field
    category: "Services",
    images: ["/consultation-service.png"],
    packagingDetails: "Virtual consultation via video call",
    moq: 1,
    inStock: true,
  },
  {
    id: 3,
    name: "Cloud Migration Package",
    description: "Complete cloud migration service with 24/7 support and data backup.",
    price: 41999.99,
    gstRate: 18, // Added GST rate field
    category: "Services",
    images: ["/cloud-migration.png"],
    packagingDetails: "Complete service package with documentation",
    moq: 1,
    inStock: true,
  },
  {
    id: 4,
    name: "Mobile App Development",
    description: "Custom mobile app development for iOS and Android platforms.",
    price: 249999.99,
    gstRate: 18, // Added GST rate field
    category: "Development",
    images: ["/mobile-app-dev.png"],
    packagingDetails: "Source code delivery with deployment guide",
    moq: 1,
    inStock: false,
  },
]

export function CatalogManager() {
  const [products, setProducts] = useState(sampleProducts)
  const [isAddingProduct, setIsAddingProduct] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    gstRate: "18", // Added GST rate to new product state
    category: "",
    images: [] as string[],
    packagingDetails: "",
    moq: "",
  })

  const calculateGSTAmount = (price: number, gstRate: number) => {
    return (price * gstRate) / 100
  }

  const calculateTotalWithGST = (price: number, gstRate: number) => {
    return price + calculateGSTAmount(price, gstRate)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (newProduct.images.length + files.length > 5) {
      alert("Maximum 5 images allowed")
      return
    }

    const newImageUrls: string[] = []
    files.forEach((file) => {
      // Create blob URL for immediate preview
      const blobUrl = URL.createObjectURL(file)
      newImageUrls.push(blobUrl)
    })

    setNewProduct((prev) => ({
      ...prev,
      images: [...prev.images, ...newImageUrls],
    }))
  }

  const removeImage = (index: number) => {
    const imageToRemove = newProduct.images[index]
    if (imageToRemove.startsWith("blob:")) {
      URL.revokeObjectURL(imageToRemove)
    }

    setNewProduct((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price) {
      const product = {
        id: products.length + 1,
        name: newProduct.name,
        description: newProduct.description,
        price: Number.parseFloat(newProduct.price),
        gstRate: Number.parseFloat(newProduct.gstRate), // Added GST rate to product creation
        category: newProduct.category,
        images: newProduct.images.length > 0 ? newProduct.images : ["/diverse-products-still-life.png"],
        packagingDetails: newProduct.packagingDetails,
        moq: Number.parseInt(newProduct.moq) || 1,
        inStock: true,
      }
      setProducts([...products, product])

      newProduct.images.forEach((imageUrl) => {
        if (imageUrl.startsWith("blob:")) {
          URL.revokeObjectURL(imageUrl)
        }
      })

      setNewProduct({
        name: "",
        description: "",
        price: "",
        gstRate: "18", // Reset GST rate to default
        category: "",
        images: [],
        packagingDetails: "",
        moq: "",
      })
      setIsAddingProduct(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Product Catalog</h2>
          <p className="text-muted-foreground">Manage your products and services</p>
        </div>
        <Dialog open={isAddingProduct} onOpenChange={setIsAddingProduct}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
              <DialogDescription>Create a new product for your catalog</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="productName">Product Name</Label>
                <Input
                  id="productName"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  placeholder="Enter product name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="productDescription">Description</Label>
                <Textarea
                  id="productDescription"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  placeholder="Describe your product"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Product Images (Max 5)</Label>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-4">
                  <div className="flex flex-col items-center gap-2">
                    <Upload className="h-8 w-8 text-muted-foreground" />
                    <div className="text-center">
                      <Label htmlFor="imageUpload" className="cursor-pointer text-primary hover:underline">
                        Click to upload images
                      </Label>
                      <p className="text-xs text-muted-foreground mt-1">
                        PNG, JPG up to 10MB each ({newProduct.images.length}/5)
                      </p>
                    </div>
                    <Input
                      id="imageUpload"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                      disabled={newProduct.images.length >= 5}
                    />
                  </div>

                  {newProduct.images.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      {newProduct.images.map((image, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={image || "/placeholder.svg"}
                            alt={`Product ${index + 1}`}
                            className="w-full h-20 object-cover rounded border"
                            onError={(e) => {
                              console.log("[v0] Image load error:", image)
                              e.currentTarget.src = "/placeholder.svg?height=80&width=80"
                            }}
                            onLoad={() => {
                              console.log("[v0] Image loaded successfully:", image)
                            }}
                          />
                          <Button
                            variant="destructive"
                            size="sm"
                            className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeImage(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="productPrice">Price (₹) - Excluding GST</Label>
                  <Input
                    id="productPrice"
                    type="number"
                    step="0.01"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    placeholder="0.00"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="productGst">GST Rate (%)</Label>
                  <Input
                    id="productGst"
                    type="number"
                    step="0.01"
                    min="0"
                    max="28"
                    value={newProduct.gstRate}
                    onChange={(e) => setNewProduct({ ...newProduct, gstRate: e.target.value })}
                    placeholder="18"
                  />
                </div>
              </div>

              {newProduct.price && newProduct.gstRate && (
                <div className="bg-muted/50 p-3 rounded-lg space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Price (Excl. GST):</span>
                    <span>₹{Number.parseFloat(newProduct.price).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>GST ({newProduct.gstRate}%):</span>
                    <span>
                      ₹
                      {calculateGSTAmount(
                        Number.parseFloat(newProduct.price),
                        Number.parseFloat(newProduct.gstRate),
                      ).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold border-t pt-1">
                    <span>Total (Incl. GST):</span>
                    <span>
                      ₹
                      {calculateTotalWithGST(
                        Number.parseFloat(newProduct.price),
                        Number.parseFloat(newProduct.gstRate),
                      ).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="productMoq">MOQ (Minimum Order Quantity)</Label>
                  <Input
                    id="productMoq"
                    type="number"
                    min="1"
                    value={newProduct.moq}
                    onChange={(e) => setNewProduct({ ...newProduct, moq: e.target.value })}
                    placeholder="1"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="productCategory">Category</Label>
                  <Input
                    id="productCategory"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    placeholder="e.g., Software, Services"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="packagingDetails">Packaging Details</Label>
                <Textarea
                  id="packagingDetails"
                  value={newProduct.packagingDetails}
                  onChange={(e) => setNewProduct({ ...newProduct, packagingDetails: e.target.value })}
                  placeholder="Describe packaging, delivery method, or service format"
                  rows={2}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleAddProduct} className="flex-1">
                  Add Product
                </Button>
                <Button variant="outline" onClick={() => setIsAddingProduct(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Products</p>
                <p className="text-2xl font-bold">{products.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Avg. Price</p>
                <p className="text-2xl font-bold">
                  ₹{(products.reduce((sum, p) => sum + p.price, 0) / products.length).toFixed(0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">In Stock</p>
                <p className="text-2xl font-bold">{products.filter((p) => p.inStock).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <div className="aspect-square bg-muted flex items-center justify-center">
              {product.images && product.images.length > 0 ? (
                <img
                  src={product.images[0] || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.log("[v0] Product image load error:", product.images[0])
                    e.currentTarget.src = "/placeholder.svg?height=200&width=200"
                  }}
                />
              ) : (
                <ImageIcon className="h-12 w-12 text-muted-foreground" />
              )}
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground truncate">{product.name}</h3>
                  <Badge variant="secondary" className="text-xs mt-1">
                    {product.category}
                  </Badge>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
              <p className="text-xs text-muted-foreground mb-2">MOQ: {product.moq} units</p>

              <div className="space-y-1 mb-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Price (Excl. GST):</span>
                  <span className="font-medium">₹{product.price.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">GST ({product.gstRate}%):</span>
                  <span className="font-medium">
                    ₹{calculateGSTAmount(product.price, product.gstRate).toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t pt-1">
                  <span className="font-semibold text-primary">Total (Incl. GST):</span>
                  <span className="text-lg font-bold text-primary">
                    ₹{calculateTotalWithGST(product.price, product.gstRate).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end">
                <Badge variant={product.inStock ? "default" : "secondary"}>
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
