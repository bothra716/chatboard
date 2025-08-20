import { CatalogManager } from "@/components/catalog-manager"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function CatalogPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card px-4 py-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="text-xl font-semibold text-foreground">Product Catalog</h1>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl p-6">
        <CatalogManager />
      </div>
    </div>
  )
}
