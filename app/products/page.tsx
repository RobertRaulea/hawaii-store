"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { Star, Filter, Search, Grid, List, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"


const products = [
  {
    id: 1,
    name: "Walnut Cutting Board",
    price: 299,
    category: "cutting-boards",
    woodType: "walnut",
    size: "large",
    image: "/images/cutting-board-1.jpg",
  },
  {
    id: 2,
    name: "Oak Serving Tray",
    price: 199,
    category: "serving-trays",
    woodType: "oak",
    size: "medium",
    image: "/images/serving-board.jpg",
  },
  {
    id: 3,
    name: "Wooden Bowl Set",
    price: 149,
    category: "bowls",
    woodType: "oak",
    size: "medium",
    image: "/images/bowl.jpg",
  },
  {
    id: 4,
    name: "Maple Spoons",
    price: 89,
    category: "utensils",
    woodType: "maple",
    size: "small",
    image: "/placeholder.svg",
  },
  {
    id: 5,
    name: "Beech Storage Box",
    price: 179,
    category: "storage",
    woodType: "beech",
    size: "medium",
    image: "/placeholder.svg",
  },
  {
    id: 6,
    name: "Ash Wood Vase",
    price: 129,
    category: "decor",
    woodType: "ash",
    size: "small",
    image: "/placeholder.svg",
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
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/" className="text-gray-600 hover:text-gray-900">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-gray-900 font-light">Products</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Header */}
        <div className="mb-20 text-center">
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-8">Our Products</h1>
          <p className="text-gray-600 font-light max-w-3xl mx-auto leading-relaxed text-lg">Discover our complete collection of handcrafted wooden pieces, each designed with modern living in mind</p>
        </div>

        {/* Modern Controls */}
        <div className="flex justify-center mb-16">
          <Card className="glass-effect rounded-2xl p-2 shadow-modern border-0">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-56 border-0 rounded-xl bg-transparent font-light">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-0 shadow-modern">
                <SelectItem value="popular" className="rounded-xl">Featured</SelectItem>
                <SelectItem value="price-low" className="rounded-xl">Price: Low to High</SelectItem>
                <SelectItem value="price-high" className="rounded-xl">Price: High to Low</SelectItem>
                <SelectItem value="newest" className="rounded-xl">Newest</SelectItem>
              </SelectContent>
            </Select>
          </Card>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {sortedProducts.map((product) => {
            const tinyBase64Placeholder = "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
            return (
              <Link key={product.id} href={`/products/${product.id}`} passHref>
                <Card className="group cursor-pointer overflow-hidden rounded-3xl shadow-modern hover-lift border-0 flex flex-col h-full">
                  <div className="relative h-80 overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      placeholder="empty"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.srcset = "/placeholder.svg"; 
                        target.src = "/placeholder.svg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 right-4 w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center group-hover:bg-stone-900 group-hover:text-white transition-all duration-300">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                  <CardContent className="p-6 flex-grow flex flex-col">
                    <div className="flex-grow">
                      <h3 className="font-light text-xl mb-2 text-gray-900 group-hover:text-stone-700 transition-colors">{product.name}</h3>
                      <p className="text-gray-600 font-light text-lg mb-3">{product.price} RON</p>
                      {/* Placeholder for star rating if you add it later */}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  )
}
