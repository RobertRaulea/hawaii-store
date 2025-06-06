"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ArrowRight, Leaf, Award, Truck } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const featuredProducts = [
  {
    id: 1,
    name: "Walnut Cutting Board",
    price: 299,
    image: "https://images.unsplash.com/photo-1544637985-a70ca2c21a9e?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 2,
    name: "Oak Serving Tray",
    price: 199,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 3,
    name: "Wooden Bowl Set",
    price: 149,
    image: "https://images.unsplash.com/photo-1610650522265-9e6f8e1dd6a6?w=400&h=400&fit=crop&auto=format",
  },
]

const categories = [
  {
    name: "Cutting Boards",
    image: "https://images.unsplash.com/photo-1544637985-a70ca2c21a9e?w=300&h=400&fit=crop&auto=format",
  },
  {
    name: "Serving Trays",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop&auto=format",
  },
  {
    name: "Bowls",
    image: "https://images.unsplash.com/photo-1610650522265-9e6f8e1dd6a6?w=300&h=400&fit=crop&auto=format",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-white">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1581079728702-ca0b81ac2990?w=1200&h=800&fit=crop&auto=format"
            alt="Minimalist wooden workspace"
            fill
            className="object-cover opacity-10"
          />
        </div>
        <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-light text-gray-900 mb-8 leading-tight">
            Timeless
            <span className="block font-normal">Wooden Design</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-12 font-light leading-relaxed">
            Minimalist wooden creations from Cristian, Sibiu, Romania
          </p>
          <Button size="lg" variant="outline" className="text-base px-12 py-3 font-light border-stone-300 hover:bg-stone-50">
            Explore Collection
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-lg font-light mb-3 text-gray-900">Sustainable</h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed">Responsibly sourced Romanian hardwood</p>
            </div>
            <div>
              <h3 className="text-lg font-light mb-3 text-gray-900">Handcrafted</h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed">Each piece individually shaped and finished</p>
            </div>
            <div>
              <h3 className="text-lg font-light mb-3 text-gray-900">Timeless</h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed">Minimalist design for modern living</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl font-light text-gray-900 mb-8">Collections</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link key={index} href={`/products?category=${category.name.toLowerCase().replace(" ", "-")}`}>
                <div className="group cursor-pointer">
                  <div className="relative h-80 overflow-hidden mb-4">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:opacity-90 transition-opacity duration-500"
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.svg";
                      }}
                    />
                  </div>
                  <h3 className="font-light text-lg text-center text-gray-900">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl font-light text-gray-900 mb-8">Featured</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <div className="group cursor-pointer">
                  <div className="relative h-80 overflow-hidden mb-6">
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
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-xl font-light text-gray-900 mb-6">Stay Informed</h2>
          <p className="text-gray-600 font-light mb-12 leading-relaxed">Receive updates on new collections and craftsmanship insights</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-4 py-3 border border-gray-200 focus:outline-none focus:border-stone-400 font-light"
            />
            <Button size="lg" variant="outline" className="px-8 font-light border-stone-300 hover:bg-stone-50">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
