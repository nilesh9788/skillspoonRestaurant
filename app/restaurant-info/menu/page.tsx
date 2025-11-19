"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { mockFranchises } from "@/lib/franchise-data"
import { MenuItemCard } from "@/components/menu-item-card"

export default function RestaurantMenuPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const franchiseId = searchParams.get("franchiseId") || "fr-001"
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("popular")
  const [selectedFranchise, setSelectedFranchise] = useState(franchiseId)

  const franchise = mockFranchises.find((f) => f.id === selectedFranchise)

  if (!franchise) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-semibold mb-2">Franchise Not Found</h2>
          </CardContent>
        </Card>
      </div>
    )
  }

  const menuItems = franchise.menuItems
  const categories = [
    { id: "popular", name: "Popular", count: menuItems.filter((item) => item.isPopular).length },
    { id: "starters", name: "Starters", count: menuItems.filter((item) => item.category === "starters").length },
    { id: "mains", name: "Main Course", count: menuItems.filter((item) => item.category === "mains").length },
    { id: "biryani", name: "Biryani", count: menuItems.filter((item) => item.category === "biryani").length },
    { id: "breads", name: "Breads", count: menuItems.filter((item) => item.category === "breads").length },
    { id: "beverages", name: "Beverages", count: menuItems.filter((item) => item.category === "beverages").length },
    { id: "desserts", name: "Desserts", count: menuItems.filter((item) => item.category === "desserts").length },
  ]

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "popular" ? item.isPopular : item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border p-4 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={() => router.back()}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="font-sans font-bold text-xl text-foreground">Menu</h1>
                <p className="text-sm text-muted-foreground">{franchise.restaurantInfo.name}</p>
              </div>
            </div>
            <Badge variant="secondary">View Only</Badge>
          </div>

          <div className="space-y-2 mb-4">
            <label className="text-sm font-medium text-foreground">Select Location</label>
            <Select value={selectedFranchise} onValueChange={setSelectedFranchise}>
              <SelectTrigger className="w-full md:w-96">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {mockFranchises.map((f) => (
                  <SelectItem key={f.id} value={f.id}>
                    {f.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        {/* Categories */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-6">
          <TabsList className="grid w-full grid-cols-4 mb-4">
            <TabsTrigger value="popular" className="text-xs">
              Popular
            </TabsTrigger>
            <TabsTrigger value="starters" className="text-xs">
              Starters
            </TabsTrigger>
            <TabsTrigger value="mains" className="text-xs">
              Mains
            </TabsTrigger>
            <TabsTrigger value="biryani" className="text-xs">
              Biryani
            </TabsTrigger>
          </TabsList>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.slice(4).map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="whitespace-nowrap text-xs"
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </Tabs>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredItems.map((item) => (
            <MenuItemCard
              key={item.id}
              id={item.id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
              rating={item.rating}
              reviewCount={item.reviewCount}
              isVeg={item.isVeg}
              isPopular={item.isPopular}
              showReviewsLink={true}
            />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No items found matching your search.</p>
          </div>
        )}
      </main>
    </div>
  )
}
