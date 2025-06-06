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
    <header className="sticky top-0 z-50 w-full border-b border-stone-100 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex h-36 items-center justify-between">
          {/* Left Navigation */}
          <div className="flex items-center space-x-8 flex-1">
            <Link href="/products" className="text-gray-600 hover:text-gray-900 font-light text-sm">
              Products
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900 font-light text-sm">
              About
            </Link>
          </div>

          {/* Center Logo */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/hawaii-logo.svg" 
              alt="Hawaii Woodworks Logo" 
              width={250} 
              height={250}
              className="w-64 h-64"
            />
          </Link>

          {/* Right Actions */}
          <div className="flex items-center space-x-6 flex-1 justify-end">
            
            {/* Cart */}
            <Link href="/cart">
              <Button variant="ghost" size="sm" className="relative p-0">
                <ShoppingCart className="h-5 w-5 text-gray-600" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs bg-stone-900">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* User Menu */}
            <Button variant="ghost" size="sm" className="p-0">
              <User className="h-5 w-5 text-gray-600" />
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden p-0">
                  <Menu className="h-5 w-5 text-gray-600" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <SheetHeader>
                  <SheetTitle className="font-light">Menu</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col space-y-6 mt-8">
                  <Link href="/products" className="text-gray-600 hover:text-gray-900 font-light">
                    Products
                  </Link>
                  <Link href="/about" className="text-gray-600 hover:text-gray-900 font-light">
                    About
                  </Link>
                  <Link href="/cart" className="text-gray-600 hover:text-gray-900 font-light">
                    Cart
                  </Link>
                  <Link href="/account" className="text-gray-600 hover:text-gray-900 font-light">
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
