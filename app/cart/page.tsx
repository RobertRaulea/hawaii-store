"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const initialCartItems = [
  {
    id: 1,
    name: "Premium Walnut Cutting Board",
    price: 89.99,
    quantity: 1,
    image: "/placeholder.svg?height=150&width=150",
    engraving: "The Johnson Family",
    engravingPrice: 15.0,
  },
  {
    id: 2,
    name: "Oak Serving Tray",
    price: 64.99,
    quantity: 2,
    image: "/placeholder.svg?height=150&width=150",
  },
  {
    id: 3,
    name: "Cherry Wood Coaster Set",
    price: 34.99,
    quantity: 1,
    image: "/placeholder.svg?height=150&width=150",
  },
]

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [discountCode, setDiscountCode] = useState("")
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; amount: number } | null>(null)

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id)
      return
    }
    setCartItems((items) => items.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const applyDiscount = () => {
    // Simple discount logic - in real app this would call an API
    const validCodes = {
      WELCOME10: 10,
      SAVE20: 20,
      FIRST15: 15,
    }

    const discount = validCodes[discountCode as keyof typeof validCodes]
    if (discount) {
      setAppliedDiscount({ code: discountCode, amount: discount })
      setDiscountCode("")
    }
  }

  const removeDiscount = () => {
    setAppliedDiscount(null)
  }

  const subtotal = cartItems.reduce((sum, item) => {
    const itemTotal = item.price * item.quantity
    const engravingTotal = item.engraving ? (item.engravingPrice || 0) * item.quantity : 0
    return sum + itemTotal + engravingTotal
  }, 0)

  const discountAmount = appliedDiscount ? (subtotal * appliedDiscount.amount) / 100 : 0
  const discountedSubtotal = subtotal - discountAmount
  const shipping = discountedSubtotal >= 150 ? 0 : 12.99
  const tax = discountedSubtotal * 0.08 // 8% tax
  const total = discountedSubtotal + shipping + tax

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="h-24 w-24 text-gray-400 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">Looks like you haven't added any items to your cart yet.</p>
          <Link href="/products">
            <Button size="lg">
              Continue Shopping
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover rounded-lg"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.name}</h3>
                      {item.engraving && (
                        <p className="text-sm text-gray-600 mb-2">
                          Custom engraving: "{item.engraving}" (+${item.engravingPrice?.toFixed(2)})
                        </p>
                      )}
                      <p className="text-lg font-bold text-gray-900">
                        ${item.price.toFixed(2)}
                        {item.engraving && item.engravingPrice && (
                          <span className="text-sm font-normal text-gray-600">
                            {" "}
                            + ${item.engravingPrice.toFixed(2)} engraving
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="text-lg font-medium w-8 text-center">{item.quantity}</span>
                      <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Discount Code */}
                <div>
                  <Label htmlFor="discount" className="text-sm font-medium">
                    Discount Code
                  </Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      id="discount"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                      placeholder="Enter code"
                    />
                    <Button onClick={applyDiscount} variant="outline">
                      Apply
                    </Button>
                  </div>
                  {appliedDiscount && (
                    <div className="flex items-center justify-between mt-2 p-2 bg-green-50 rounded-lg">
                      <span className="text-sm text-green-700">
                        {appliedDiscount.code} applied ({appliedDiscount.amount}% off)
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={removeDiscount}
                        className="text-green-700 hover:text-green-800"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>

                  {appliedDiscount && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({appliedDiscount.amount}%)</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>
                      {shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {shipping > 0 && (
                  <div className="p-3 bg-amber-50 rounded-lg">
                    <p className="text-sm text-amber-700">
                      Add ${(150 - discountedSubtotal).toFixed(2)} more for free shipping!
                    </p>
                  </div>
                )}

                <Link href="/checkout">
                  <Button size="lg" className="w-full">
                    Proceed to Checkout
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>

                <Link href="/products">
                  <Button variant="outline" size="lg" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
