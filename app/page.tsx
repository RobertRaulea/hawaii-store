"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ArrowRight, Leaf, Award, Truck } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"
import { getRandomUnsplashPhoto, type UnsplashPhoto } from "../lib/unsplash"
import Link from "next/link"

const featuredProducts = [
  { id: '1', name: 'Walnut Cutting Board', price: '$45', image: '/images/cutting-board-2.jpg', description: 'Handcrafted from rich walnut wood.' },
  { id: '2', name: 'Oak Serving Tray', price: '$60', image: '/images/serving-board.jpg', description: 'Elegant and durable oak serving tray.' },
  { id: '3', name: 'Wooden Bowl Set', price: '$75', image: '/images/bowl.jpg', description: 'Set of three artisanal wooden bowls.' },
];


const categories = [
  { id: '1', name: 'Cutting Boards', image: '/images/cutting-board-1.jpg', description: 'Explore our collection of handmade cutting boards.' },
  { id: '2', name: 'Serving Trays', image: '/images/serving-board.jpg', description: 'Discover beautifully crafted serving trays.' },
  { id: '3', name: 'Bowls', image: '/images/bowl.jpg', description: 'Unique wooden bowls for every occasion.' },
];


export default function HomePage() {
  
  const tinyBase64Placeholder = "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 to-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="Minimalist wooden workspace background"
            fill
            sizes="100vw"
            priority
            className="object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.srcset = "/placeholder-hero.svg"; 
              target.src = "/placeholder-hero.svg";
            }}
          />
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div className="glass-effect rounded-3xl p-12 shadow-modern">
            <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-8 leading-tight">
              Timeless
              <span className="block font-normal bg-gradient-to-r from-stone-600 to-stone-800 bg-clip-text text-transparent">Wooden Design</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 font-light leading-relaxed">
              Minimalist wooden creations from Cristian, Sibiu, Romania
            </p>
            <Button size="lg" className="text-base px-12 py-4 font-light rounded-2xl bg-stone-900 hover:bg-stone-800 text-white shadow-modern hover-lift">
              Explore Collection
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">Crafted with Purpose</h2>
            <p className="text-gray-600 font-light text-lg max-w-2xl mx-auto">Every piece embodies our commitment to quality, sustainability, and timeless design</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="glass-effect rounded-2xl p-8 text-center hover-lift shadow-modern border-0">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-light mb-4 text-gray-900">Sustainable</h3>
              <p className="text-gray-600 font-light leading-relaxed">Responsibly sourced Romanian hardwood from certified sustainable forests</p>
            </Card>
            <Card className="glass-effect rounded-2xl p-8 text-center hover-lift shadow-modern border-0">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-light mb-4 text-gray-900">Handcrafted</h3>
              <p className="text-gray-600 font-light leading-relaxed">Each piece individually shaped and finished by skilled Romanian artisans</p>
            </Card>
            <Card className="glass-effect rounded-2xl p-8 text-center hover-lift shadow-modern border-0">
              <div className="w-16 h-16 bg-gradient-to-br from-stone-400 to-stone-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-light mb-4 text-gray-900">Timeless</h3>
              <p className="text-gray-600 font-light leading-relaxed">Minimalist design principles for modern living spaces</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-32 bg-gradient-to-b from-stone-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-6">Collections</h2>
            <p className="text-gray-600 font-light text-lg max-w-2xl mx-auto">Discover our carefully curated selection of handcrafted wooden pieces</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {categories.map((category, index) => (
              <Link key={index} href={`/products?category=${category.name.toLowerCase().replace(" ", "-")}`}>
                <Card className="group cursor-pointer overflow-hidden rounded-3xl shadow-modern hover-lift border-0">
                  <div className="relative h-96 overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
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
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6">
                      <h3 className="font-light text-2xl text-white mb-1">{category.name}</h3>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-6">Featured Products</h2>
            <p className="text-gray-600 font-light text-lg max-w-2xl mx-auto">Handpicked favorites showcasing our finest craftsmanship</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <Card className="group cursor-pointer overflow-hidden rounded-3xl shadow-modern hover-lift border-0">
                  <div className="relative h-80 overflow-hidden">
                    <Image
                      src={product.image}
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
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-light text-xl mb-2 text-gray-900">{product.name}</h3>
                        <p className="text-gray-600 font-light text-lg">{product.price}</p>
                      </div>
                      <Button variant="ghost" size="sm" className="rounded-full p-2 hover:bg-stone-100">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 bg-gradient-to-br from-stone-900 to-stone-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="glass-effect rounded-3xl p-12 shadow-modern border border-white/10">
            <h2 className="text-3xl md:text-4xl font-light text-white mb-6">Stay Connected</h2>
            <p className="text-stone-200 font-light mb-12 leading-relaxed text-lg max-w-2xl mx-auto">
              Be the first to discover new collections and receive insights into our craftsmanship process
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-2xl border-0 bg-white/10 backdrop-blur-sm text-white placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-white/20 font-light"
              />
              <Button size="lg" className="px-8 py-4 font-light rounded-2xl bg-white text-stone-900 hover:bg-stone-100 shadow-modern">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
