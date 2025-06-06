import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-stone-50 to-white text-gray-600 border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Company Info */}
          <div className="space-y-8">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-stone-800 to-stone-900 rounded-2xl flex items-center justify-center shadow-modern">
                <span className="text-white font-light text-xl">HW</span>
              </div>
              <span className="font-light text-2xl text-gray-900">Hawaii Woodworks</span>
            </div>
            <p className="text-gray-600 leading-relaxed font-light max-w-sm">
              Minimalist wooden creations from Cristian, Sibiu, Romania. Timeless design meets sustainable craftsmanship.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="rounded-full p-3 hover:bg-stone-100">
                <Facebook className="h-5 w-5 text-gray-400" />
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full p-3 hover:bg-stone-100">
                <Instagram className="h-5 w-5 text-gray-400" />
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full p-3 hover:bg-stone-100">
                <Twitter className="h-5 w-5 text-gray-400" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h3 className="font-light text-xl text-gray-900">Collections</h3>
            <nav className="flex flex-col space-y-4">
              <Link href="/products" className="text-gray-600 hover:text-gray-900 font-light transition-colors hover:translate-x-1 transform duration-200">
                All Products
              </Link>
              <Link href="/products?category=cutting-boards" className="text-gray-600 hover:text-gray-900 font-light transition-colors hover:translate-x-1 transform duration-200">
                Cutting Boards
              </Link>
              <Link href="/products?category=serving-trays" className="text-gray-600 hover:text-gray-900 font-light transition-colors hover:translate-x-1 transform duration-200">
                Serving Trays
              </Link>
              <Link href="/products?category=bowls" className="text-gray-600 hover:text-gray-900 font-light transition-colors hover:translate-x-1 transform duration-200">
                Bowls
              </Link>
            </nav>
          </div>


          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="font-light text-xl text-gray-900">Get in Touch</h3>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center">
                  <Mail className="h-5 w-5 text-gray-600" />
                </div>
                <span className="font-light text-gray-600">hello@hawaiiwoodworks.ro</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-gray-600" />
                </div>
                <span className="font-light text-gray-600">Cristian, Sibiu, Romania</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-stone-200">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-500 font-light">&copy; 2024 Hawaii Woodworks. All rights reserved.</p>
            <div className="flex space-x-6 text-sm text-gray-500">
              <Link href="/privacy" className="hover:text-gray-700 font-light transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-gray-700 font-light transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
