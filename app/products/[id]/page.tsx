"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Star, Heart, Share2, ShoppingCart, Minus, Plus, Truck, Shield, RotateCcw, Award } from "lucide-react"
import Image from "next/image"

const product = {
  id: 1,
  name: "Walnut Cutting Board",
  price: 299,
  images: [
    "https://images.unsplash.com/photo-1544637985-a70ca2c21a9e?w=600&h=600&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1610650522265-9e6f8e1dd6a6?w=600&h=600&fit=crop&auto=format",
  ],
  description:
    "Handcrafted from Romanian walnut, this cutting board embodies minimalist design and timeless functionality. Each piece showcases the natural beauty of the wood grain.",
  features: [
    "Romanian walnut construction",
    "Natural oil finish",
    "Minimalist design",
    "Hand-finished surface",
    "Sustainable materials",
  ],
  specifications: {
    dimensions: "45cm x 30cm x 4cm",
    weight: "1.5 kg",
    material: "Romanian Walnut",
    finish: "Natural oil",
    care: "Hand wash, oil monthly",
  },
  inStock: true,
  stockCount: 5,
}

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "Absolutely beautiful cutting board! The walnut grain is gorgeous and it's the perfect size for my kitchen. Quality is outstanding.",
  },
  {
    id: 2,
    name: "Mike Chen",
    rating: 5,
    date: "1 month ago",
    comment:
      "This cutting board exceeded my expectations. The craftsmanship is incredible and it's become the centerpiece of my kitchen.",
  },
  {
    id: 3,
    name: "Emily Davis",
    rating: 4,
    date: "2 months ago",
    comment:
      "Great quality board, though it was smaller than I expected. Still very happy with the purchase and the beautiful wood grain.",
  },
]

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [engravingText, setEngravingText] = useState("")
  const [showEngravingModal, setShowEngravingModal] = useState(false)

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= product.stockCount) {
      setQuantity(newQuantity)
    }
  }

  const handleAddToCart = () => {
    // Add to cart logic here
    console.log("Added to cart:", { productId: product.id, quantity, engraving: engravingText })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-stone-50">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Breadcrumb */}
        <div className="mb-12">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/" className="text-gray-600 hover:text-gray-900">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/products" className="text-gray-600 hover:text-gray-900">Products</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-gray-900 font-light">{product.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Product Images */}
          <div className="space-y-8">
            <Card className="overflow-hidden rounded-3xl shadow-modern border-0">
              <div className="relative aspect-square bg-stone-50">
                <Image
                  src={product.images[selectedImage] || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
            </Card>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                    selectedImage === index ? "border-stone-400 shadow-modern" : "border-stone-200 hover:border-stone-300"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-10">
            <div className="space-y-6">
              <h1 className="text-3xl md:text-4xl font-light text-gray-900">{product.name}</h1>
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-light text-gray-900">{product.price} RON</span>
                <Badge className="bg-green-100 text-green-800 rounded-full px-3 py-1 font-light">In Stock</Badge>
              </div>
            </div>

            <Card className="glass-effect rounded-2xl p-6 shadow-modern border-0">
              <p className="text-gray-600 font-light leading-relaxed text-lg">{product.description}</p>
            </Card>

            {/* Features */}
            <div>
              <h3 className="font-light text-xl text-gray-900 mb-6">Product Details</h3>
              <Card className="glass-effect rounded-2xl p-6 shadow-modern border-0">
                <ul className="space-y-4">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600 font-light">
                      <div className="w-2 h-2 bg-stone-400 rounded-full mr-4 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>


            {/* Quantity and Add to Cart */}
            <div className="space-y-8">
              <div>
                <Label className="text-lg font-light text-gray-900 mb-4 block">Quantity</Label>
                <div className="flex items-center space-x-6 mb-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleQuantityChange(-1)} 
                    disabled={quantity <= 1} 
                    className="rounded-full w-12 h-12 border-stone-300 hover:bg-stone-100"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-2xl font-light w-12 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stockCount}
                    className="rounded-full w-12 h-12 border-stone-300 hover:bg-stone-100"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500 font-light">{product.stockCount} pieces available</p>
              </div>

              <div className="space-y-4">
                <Button 
                  size="lg" 
                  className="w-full font-light rounded-2xl bg-stone-900 hover:bg-stone-800 text-white py-4 text-lg shadow-modern hover-lift" 
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="mr-3 h-5 w-5" />
                  Add to Cart
                </Button>
                <div className="flex space-x-3">
                  <Button variant="outline" size="lg" className="flex-1 rounded-2xl border-stone-300 hover:bg-stone-50">
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="lg" className="flex-1 rounded-2xl border-stone-300 hover:bg-stone-50">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Shipping Info */}
            <Card className="glass-effect rounded-2xl p-6 shadow-modern border-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <Truck className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-light text-sm text-gray-900">Free Shipping</p>
                    <p className="text-xs text-gray-500">Within Romania</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                    <Award className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-light text-sm text-gray-900">Handcrafted</p>
                    <p className="text-xs text-gray-500">Made to order</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <RotateCcw className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-light text-sm text-gray-900">Easy Returns</p>
                    <p className="text-xs text-gray-500">14-day policy</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-32">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-2 glass-effect rounded-2xl p-2 shadow-modern border-0">
              <TabsTrigger value="details" className="rounded-xl font-light">Specifications</TabsTrigger>
              <TabsTrigger value="care" className="rounded-xl font-light">Care Instructions</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="mt-8">
              <Card className="glass-effect rounded-2xl p-8 shadow-modern border-0">
                <div className="max-w-3xl">
                  <h3 className="text-2xl font-light text-gray-900 mb-8">Product Specifications</h3>
                  <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <dt className="text-gray-600 font-light text-sm uppercase tracking-wide">Dimensions</dt>
                      <dd className="font-light text-lg text-gray-900">{product.specifications.dimensions}</dd>
                    </div>
                    <div className="space-y-2">
                      <dt className="text-gray-600 font-light text-sm uppercase tracking-wide">Weight</dt>
                      <dd className="font-light text-lg text-gray-900">{product.specifications.weight}</dd>
                    </div>
                    <div className="space-y-2">
                      <dt className="text-gray-600 font-light text-sm uppercase tracking-wide">Material</dt>
                      <dd className="font-light text-lg text-gray-900">{product.specifications.material}</dd>
                    </div>
                    <div className="space-y-2">
                      <dt className="text-gray-600 font-light text-sm uppercase tracking-wide">Finish</dt>
                      <dd className="font-light text-lg text-gray-900">{product.specifications.finish}</dd>
                    </div>
                  </dl>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="care" className="mt-8">
              <Card className="glass-effect rounded-2xl p-8 shadow-modern border-0">
                <div className="max-w-3xl">
                  <h3 className="text-2xl font-light text-gray-900 mb-8">Care Instructions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                        <span className="text-blue-600 font-semibold">1</span>
                      </div>
                      <h4 className="font-light text-lg text-gray-900">Daily Care</h4>
                      <p className="text-gray-600 font-light leading-relaxed">
                        Wash with warm soapy water and dry immediately. Never soak or place in dishwasher.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                        <span className="text-green-600 font-semibold">2</span>
                      </div>
                      <h4 className="font-light text-lg text-gray-900">Monthly Maintenance</h4>
                      <p className="text-gray-600 font-light leading-relaxed">
                        Apply natural oil monthly to maintain the wood's beauty and prevent cracking.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
                        <span className="text-amber-600 font-semibold">3</span>
                      </div>
                      <h4 className="font-light text-lg text-gray-900">Storage</h4>
                      <p className="text-gray-600 font-light leading-relaxed">
                        Store in a dry place with good air circulation to prevent warping.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

          </Tabs>
        </div>
      </div>
    </div>
  )
}
