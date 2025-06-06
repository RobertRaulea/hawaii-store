"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, ShoppingCart, User, Menu, Heart, Package, Settings, LogOut } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Header() {
  const [cartItemCount] = useState(3)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <header className="sticky top-0 z-50 w-full glass-effect border-b border-white/20 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-stone-800 to-stone-900 rounded-2xl flex items-center justify-center shadow-modern">
              <span className="text-white font-light text-lg">HW</span>
            </div>
            <span className="font-light text-2xl text-gray-900 hidden sm:block">Hawaii Woodworks</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-12">
            <Link href="/products" className="text-gray-600 hover:text-gray-900 font-light text-sm transition-colors">
              Products
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900 font-light text-sm transition-colors">
              About
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <Link href="/cart">
              <Button variant="ghost" size="sm" className="relative rounded-xl hover:bg-stone-100 p-3">
                <ShoppingCart className="h-5 w-5 text-gray-600" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-gradient-to-r from-stone-800 to-stone-900 text-white shadow-modern">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* User Menu */}
            <Button variant="ghost" size="sm" className="rounded-xl hover:bg-stone-100 p-3">
              <User className="h-5 w-5 text-gray-600" />
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden rounded-xl hover:bg-stone-100 p-3">
                  <Menu className="h-5 w-5 text-gray-600" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 rounded-l-3xl border-0 shadow-modern">
                <SheetHeader className="pb-6">
                  <SheetTitle className="font-light text-2xl text-left">Menu</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col space-y-1">
                  <Link href="/products" className="px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-stone-50 rounded-2xl font-light transition-colors">
                    Products
                  </Link>
                  <Link href="/about" className="px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-stone-50 rounded-2xl font-light transition-colors">
                    About
                  </Link>
                  <Link href="/cart" className="px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-stone-50 rounded-2xl font-light transition-colors">
                    Cart
                  </Link>
                  <Link href="/account" className="px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-stone-50 rounded-2xl font-light transition-colors">
                    Account
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
