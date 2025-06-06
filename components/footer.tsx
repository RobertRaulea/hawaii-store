import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-stone-50 text-gray-600 border-t border-stone-100">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <Image 
                src="/hawaii-logo.svg" 
                alt="Hawaii Woodworks Logo" 
                width={80} 
                height={80}
                className="w-20 h-20"
              />
              <span className="font-light text-xl text-gray-900">Hawaii Woodworks</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed font-light">
              Minimalist wooden creations from Cristian, Sibiu, Romania. Timeless design meets sustainable craftsmanship.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-light text-gray-900">Collections</h3>
            <nav className="flex flex-col space-y-3">
              <Link href="/products" className="text-gray-600 hover:text-gray-900 text-sm font-light">
                All Products
              </Link>
              <Link href="/products?category=cutting-boards" className="text-gray-600 hover:text-gray-900 text-sm font-light">
                Cutting Boards
              </Link>
              <Link href="/products?category=serving-trays" className="text-gray-600 hover:text-gray-900 text-sm font-light">
                Serving Trays
              </Link>
              <Link href="/products?category=bowls" className="text-gray-600 hover:text-gray-900 text-sm font-light">
                Bowls
              </Link>
            </nav>
          </div>


          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="font-light text-gray-900">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Mail className="h-4 w-4" />
                <span className="font-light">hello@hawaiiwoodworks.ro</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                <span className="font-light">Cristian, Sibiu, Romania</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-12 bg-stone-200" />

        <div className="text-center">
          <p className="text-sm text-gray-500 font-light">&copy; 2024 Hawaii Woodworks. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
