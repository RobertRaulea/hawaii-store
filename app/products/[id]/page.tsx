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
import { Star, Heart, Share2, ShoppingCart, Minus, Plus, Truck, Shield, RotateCcw } from "lucide-react"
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
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Images */}
          <div className="space-y-6">
            <div className="relative aspect-square overflow-hidden bg-stone-50">
              <Image
                src={product.images[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square overflow-hidden border ${
                    selectedImage === index ? "border-stone-400" : "border-stone-200"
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
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl font-light text-gray-900 mb-6">{product.name}</h1>
              <div className="mb-8">
                <span className="text-2xl font-light text-gray-900">{product.price} RON</span>
              </div>
            </div>

            <p className="text-gray-600 font-light leading-relaxed">{product.description}</p>

            {/* Features */}
            <div>
              <h3 className="font-light text-gray-900 mb-4">Details</h3>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="text-gray-600 font-light text-sm">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>


            {/* Quantity and Add to Cart */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <Button variant="outline" size="sm" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1} className="border-stone-300">
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-lg font-light w-8 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stockCount}
                    className="border-stone-300"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500 font-light">{product.stockCount} pieces available</p>
              </div>

              <Button size="lg" variant="outline" className="w-full font-light border-stone-300 hover:bg-stone-50" onClick={handleAddToCart}>
                Add to Cart
              </Button>
            </div>

            {/* Shipping Info */}
            <div className="border-t border-stone-100 pt-8">
              <div className="space-y-3 text-sm text-gray-600 font-light">
                <p>Free shipping within Romania</p>
                <p>Handcrafted to order</p>
                <p>14-day return policy</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-24">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="details">Specifications</TabsTrigger>
              <TabsTrigger value="care">Care</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="mt-12">
              <div className="max-w-2xl">
                <dl className="space-y-4">
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <dt className="text-gray-600 font-light">Dimensions</dt>
                    <dd className="font-light">{product.specifications.dimensions}</dd>
                  </div>
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <dt className="text-gray-600 font-light">Weight</dt>
                    <dd className="font-light">{product.specifications.weight}</dd>
                  </div>
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <dt className="text-gray-600 font-light">Material</dt>
                    <dd className="font-light">{product.specifications.material}</dd>
                  </div>
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <dt className="text-gray-600 font-light">Finish</dt>
                    <dd className="font-light">{product.specifications.finish}</dd>
                  </div>
                </dl>
              </div>
            </TabsContent>

            <TabsContent value="care" className="mt-12">
              <div className="max-w-2xl space-y-6">
                <div>
                  <h4 className="font-light text-gray-900 mb-3">Daily Care</h4>
                  <p className="text-gray-600 font-light text-sm leading-relaxed">
                    Wash with warm soapy water and dry immediately. Never soak or place in dishwasher.
                  </p>
                </div>
                <div>
                  <h4 className="font-light text-gray-900 mb-3">Monthly Maintenance</h4>
                  <p className="text-gray-600 font-light text-sm leading-relaxed">
                    Apply natural oil monthly to maintain the wood's beauty and prevent cracking.
                  </p>
                </div>
                <div>
                  <h4 className="font-light text-gray-900 mb-3">Storage</h4>
                  <p className="text-gray-600 font-light text-sm leading-relaxed">
                    Store in a dry place with good air circulation to prevent warping.
                  </p>
                </div>
              </div>
            </TabsContent>

          </Tabs>
        </div>
      </div>
    </div>
  )
}
