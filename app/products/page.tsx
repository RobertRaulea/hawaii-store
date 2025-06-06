"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { Star, Filter, Search, Grid, List } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const products = [
  {
    id: 1,
    name: "Walnut Cutting Board",
    price: 299,
    image: "https://images.unsplash.com/photo-1544637985-a70ca2c21a9e?w=400&h=400&fit=crop&auto=format",
    category: "cutting-boards",
    woodType: "walnut",
    size: "large",
  },
  {
    id: 2,
    name: "Oak Serving Tray",
    price: 199,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&auto=format",
    category: "serving-trays",
    woodType: "oak",
    size: "medium",
  },
  {
    id: 3,
    name: "Wooden Bowl Set",
    price: 149,
    image: "https://images.unsplash.com/photo-1610650522265-9e6f8e1dd6a6?w=400&h=400&fit=crop&auto=format",
    category: "bowls",
    woodType: "oak",
    size: "medium",
  },
  {
    id: 4,
    name: "Maple Spoons",
    price: 89,
    image: "https://images.unsplash.com/photo-1599020792689-9ba07c76eb44?w=400&h=400&fit=crop&auto=format",
    category: "utensils",
    woodType: "maple",
    size: "small",
  },
  {
    id: 5,
    name: "Beech Storage Box",
    price: 179,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&auto=format",
    category: "storage",
    woodType: "beech",
    size: "medium",
  },
  {
    id: 6,
    name: "Ash Wood Vase",
    price: 129,
    image: "https://images.unsplash.com/photo-1581079728702-ca0b81ac2990?w=400&h=400&fit=crop&auto=format",
    category: "decor",
    woodType: "ash",
    size: "small",
  },
]

const categories = [
  { id: "cutting-boards", name: "Cutting Boards" },
  { id: "serving-trays", name: "Serving Trays" },
  { id: "bowls", name: "Bowls" },
  { id: "utensils", name: "Utensils" },
  { id: "storage", name: "Storage" },
  { id: "decor", name: "Décor" },
]

const woodTypes = [
  { id: "walnut", name: "Walnut" },
  { id: "oak", name: "Oak" },
  { id: "maple", name: "Maple" },
  { id: "beech", name: "Beech" },
  { id: "ash", name: "Ash" },
]

const sizes = [
  { id: "small", name: "Small" },
  { id: "medium", name: "Medium" },
  { id: "large", name: "Large" },
]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedWoodTypes, setSelectedWoodTypes] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 300])
  const [sortBy, setSortBy] = useState("popular")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)
    const matchesWoodType = selectedWoodTypes.length === 0 || selectedWoodTypes.includes(product.woodType)
    const matchesSize = selectedSizes.length === 0 || selectedSizes.includes(product.size)
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]

    return matchesSearch && matchesCategory && matchesWoodType && matchesSize && matchesPrice
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return 0
      case "newest":
        return b.id - a.id
      default:
        return 0
    }
  })

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, categoryId])
    } else {
      setSelectedCategories(selectedCategories.filter((id) => id !== categoryId))
    }
  }

  const handleWoodTypeChange = (woodTypeId: string, checked: boolean) => {
    if (checked) {
      setSelectedWoodTypes([...selectedWoodTypes, woodTypeId])
    } else {
      setSelectedWoodTypes(selectedWoodTypes.filter((id) => id !== woodTypeId))
    }
  }

  const handleSizeChange = (sizeId: string, checked: boolean) => {
    if (checked) {
      setSelectedSizes([...selectedSizes, sizeId])
    } else {
      setSelectedSizes(selectedSizes.filter((id) => id !== sizeId))
    }
  }

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={category.id}
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
              />
              <Label htmlFor={category.id} className="text-sm cursor-pointer">
                {category.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Wood Types */}
      <div>
        <h3 className="font-semibold mb-3">Wood Type</h3>
        <div className="space-y-2">
          {woodTypes.map((woodType) => (
            <div key={woodType.id} className="flex items-center space-x-2">
              <Checkbox
                id={woodType.id}
                checked={selectedWoodTypes.includes(woodType.id)}
                onCheckedChange={(checked) => handleWoodTypeChange(woodType.id, checked as boolean)}
              />
              <Label htmlFor={woodType.id} className="text-sm cursor-pointer">
                {woodType.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="font-semibold mb-3">Size</h3>
        <div className="space-y-2">
          {sizes.map((size) => (
            <div key={size.id} className="flex items-center space-x-2">
              <Checkbox
                id={size.id}
                checked={selectedSizes.includes(size.id)}
                onCheckedChange={(checked) => handleSizeChange(size.id, checked as boolean)}
              />
              <Label htmlFor={size.id} className="text-sm cursor-pointer">
                {size.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-3">Price Range</h3>
        <div className="px-2">
          <Slider value={priceRange} onValueChange={setPriceRange} max={300} step={10} className="mb-2" />
          <div className="flex justify-between text-sm text-gray-600">
            <span>{priceRange[0]} RON</span>
            <span>{priceRange[1]} RON</span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-3xl font-light text-gray-900 mb-6">Products</h1>
          <p className="text-gray-600 font-light max-w-2xl mx-auto leading-relaxed">Handcrafted wooden pieces designed for modern living</p>
        </div>

        {/* Simple Controls */}
        <div className="flex justify-center mb-12">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48 border-stone-200">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Featured</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <div className="group cursor-pointer">
                <div className="relative h-80 overflow-hidden mb-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:opacity-90 transition-opacity duration-500"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg";
                    }}
                  />
                </div>
                <div className="text-center">
                  <h3 className="font-light text-lg mb-2 text-gray-900">{product.name}</h3>
                  <p className="text-gray-600 font-light">{product.price} RON</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
