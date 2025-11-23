"use client"

import { useState } from "react"

import type React from "react"
import { useEffect } from "react"
import { X, Minus, Plus, ShoppingBag, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { type Product, type User, addOrder } from "@/lib/store"
import { useRouter } from "next/navigation"

interface CartDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  cart: { product: Product; quantity: number; selectedColor?: string; selectedSize?: string }[]
  onUpdateCart: (cart: { product: Product; quantity: number; selectedColor?: string; selectedSize?: string }[]) => void
  user: User | null
  currency?: string
  paymentMethods?: {
    orangeMoney?: string
    africellMoney?: string
  }
  defaultCheckoutStep?: "cart" | "checkout"
}

export function CartDrawer({
  open,
  onOpenChange,
  cart,
  onUpdateCart,
  user,
  currency = "Nle",
  paymentMethods,
  defaultCheckoutStep = "cart",
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "checkout">("cart")
  const [email, setEmail] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<"Orange Money" | "Africell Money" | undefined>(undefined)
  const [paymentPhone, setPaymentPhone] = useState("")
  const [orderPlaced, setOrderPlaced] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (open) {
      setCheckoutStep(defaultCheckoutStep)
    }
  }, [open, defaultCheckoutStep])

  const updateQuantity = (productId: string, newQuantity: number, selectedColor?: string, selectedSize?: string) => {
    if (newQuantity === 0) {
      onUpdateCart(
        cart.filter(
          (item) =>
            !(
              item.product.id === productId &&
              item.selectedColor === selectedColor &&
              item.selectedSize === selectedSize
            ),
        ),
      )
    } else {
      onUpdateCart(
        cart.map((item) =>
          item.product.id === productId && item.selectedColor === selectedColor && item.selectedSize === selectedSize
            ? { ...item, quantity: newQuantity }
            : item,
        ),
      )
    }
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      router.push("/login")
      return
    }

    if (cart.length === 0) return

    if (!customerPhone) {
      alert("Please enter your contact phone number")
      return
    }
    if (!paymentMethod) {
      alert("Please select a payment method")
      return
    }
    if (!paymentPhone) {
      alert("Please enter the phone number used for payment")
      return
    }

    // Create orders for each cart item
    cart.forEach((item) => {
      addOrder({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        totalPrice: item.product.price * item.quantity,
        customerEmail: user.email,
        customerId: user.id,
        customerPhone,
        paymentMethod,
        paymentPhoneNumber: paymentPhone,
        color: item.selectedColor,
        size: item.selectedSize,
        status: "pending",
      })
    })

    setOrderPlaced(true)
    setTimeout(() => {
      onUpdateCart([])
      setEmail("")
      setCustomerPhone("")
      setPaymentMethod(undefined)
      setPaymentPhone("")
      setCheckoutStep("cart")
      setOrderPlaced(false)
      onOpenChange(false)
    }, 4000)
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <div className="mx-auto w-full max-w-2xl">
          <DrawerHeader>
            <DrawerTitle>
              {orderPlaced ? "Order Placed Successfully!" : checkoutStep === "cart" ? "Shopping Cart" : "Checkout"}
            </DrawerTitle>
            <DrawerDescription>
              {orderPlaced
                ? "Please check your email for order details."
                : checkoutStep === "cart"
                  ? `${cart.length} item(s) in your cart`
                  : "Complete your purchase"}
            </DrawerDescription>
          </DrawerHeader>

          <div className="max-h-[60vh] overflow-y-auto p-4">
            {orderPlaced ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                  <ShoppingBag className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-center">Thank you for your order!</h3>
                <div className="bg-muted p-4 rounded-lg max-w-sm text-center">
                  <p className="text-sm text-muted-foreground mb-2">Your order has been recorded.</p>
                  <p className="text-sm font-medium">
                    Please proceed with the payment to the Orange Money or Africel Money numbers provided.
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Our team will contact you shortly to confirm the payment and delivery.
                  </p>
                </div>
              </div>
            ) : checkoutStep === "cart" ? (
              <>
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <p className="text-muted-foreground">Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <div key={`${item.product.id}-${index}`} className="flex gap-4 rounded-lg border p-4">
                        <img
                          src={item.product.image || "/placeholder.svg"}
                          alt={item.product.name}
                          className="h-20 w-20 rounded-lg object-cover"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <h4 className="font-semibold">{item.product.name}</h4>
                            <div className="flex gap-2 text-xs text-muted-foreground">
                              {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                              {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {currency}
                              {item.product.price.toFixed(2)} each
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1,
                                  item.selectedColor,
                                  item.selectedSize,
                                )
                              }
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1,
                                  item.selectedColor,
                                  item.selectedSize,
                                )
                              }
                              disabled={item.quantity >= item.product.stock}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => updateQuantity(item.product.id, 0, item.selectedColor, item.selectedSize)}
                              className="ml-auto"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">
                            {currency}
                            {(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <form onSubmit={handleCheckout} className="space-y-4">
                {user ? (
                  <div className="rounded-lg border bg-muted/30 p-4">
                    <h4 className="mb-2 font-semibold">Customer Information</h4>
                    <p className="text-sm text-muted-foreground">Name: {user.name}</p>
                    <p className="text-sm text-muted-foreground">Email: {user.email}</p>
                  </div>
                ) : (
                  <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
                    <p className="text-sm text-yellow-800">Please sign in to complete your purchase</p>
                  </div>
                )}

                <div className="rounded-lg border bg-muted/30 p-4">
                  <h4 className="mb-2 font-semibold">Order Summary</h4>
                  <div className="space-y-2 text-sm">
                    {cart.map((item, index) => (
                      <div key={`${item.product.id}-${index}`} className="flex justify-between">
                        <span className="text-muted-foreground">
                          {item.product.name} {item.selectedSize ? `(${item.selectedSize})` : ""} x {item.quantity}
                        </span>
                        <span>
                          {currency}
                          {(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                    <div className="border-t pt-2">
                      <div className="flex justify-between font-semibold">
                        <span>Total</span>
                        <span>
                          {currency}
                          {totalPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customer-phone">Contact Phone Number</Label>
                  <Input
                    id="customer-phone"
                    placeholder="e.g. +232 76 123 456"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    required
                    className="bg-white border-gray-200"
                  />
                </div>

                <div className="rounded-lg border border-gray-200 bg-white p-4 space-y-4">
                  <h4 className="font-semibold flex items-center text-blue-600">
                    <CreditCard className="mr-2 h-4 w-4" /> Payment Method
                  </h4>

                  <RadioGroup
                    value={paymentMethod}
                    onValueChange={(val) => setPaymentMethod(val as "Orange Money" | "Africell Money")}
                    className="space-y-4"
                  >
                    <div
                      className={`flex flex-col space-y-2 rounded-lg border p-3 ${paymentMethod === "Orange Money" ? "border-blue-200 bg-blue-50" : "border-gray-200"}`}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Orange Money" id="orange-money" />
                        <Label htmlFor="orange-money" className="font-medium text-orange-600">
                          Orange Money
                        </Label>
                      </div>
                      <div className="pl-6 text-xs text-muted-foreground">
                        Send to:{" "}
                        <span className="font-mono font-medium text-foreground">
                          {paymentMethods?.orangeMoney || "+232 76 000 000"}
                        </span>
                      </div>
                      {paymentMethod === "Orange Money" && (
                        <div className="pl-6 pt-2">
                          <Label htmlFor="payment-phone-orange" className="text-xs">
                            Your Orange Money Number
                          </Label>
                          <Input
                            id="payment-phone-orange"
                            placeholder="Enter the number you paid from"
                            value={paymentPhone}
                            onChange={(e) => setPaymentPhone(e.target.value)}
                            className="mt-1 bg-white h-8 text-sm"
                          />
                        </div>
                      )}
                    </div>

                    <div
                      className={`flex flex-col space-y-2 rounded-lg border p-3 ${paymentMethod === "Africell Money" ? "border-blue-200 bg-blue-50" : "border-gray-200"}`}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Africell Money" id="africell-money" />
                        <Label htmlFor="africell-money" className="font-medium text-red-600">
                          Africell Money
                        </Label>
                      </div>
                      <div className="pl-6 text-xs text-muted-foreground">
                        Send to:{" "}
                        <span className="font-mono font-medium text-foreground">
                          {paymentMethods?.africellMoney || "+232 77 000 000"}
                        </span>
                      </div>
                      {paymentMethod === "Africell Money" && (
                        <div className="pl-6 pt-2">
                          <Label htmlFor="payment-phone-africell" className="text-xs">
                            Your Africell Money Number
                          </Label>
                          <Input
                            id="payment-phone-africell"
                            placeholder="Enter the number you paid from"
                            value={paymentPhone}
                            onChange={(e) => setPaymentPhone(e.target.value)}
                            className="mt-1 bg-white h-8 text-sm"
                          />
                        </div>
                      )}
                    </div>
                  </RadioGroup>
                </div>

                {user ? (
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Order Product
                  </Button>
                ) : (
                  <Button type="button" className="w-full" onClick={() => router.push("/login")}>
                    Sign In to Continue
                  </Button>
                )}
              </form>
            )}
          </div>

          {!orderPlaced && (
            <DrawerFooter>
              {checkoutStep === "cart" ? (
                <>
                  {cart.length > 0 && (
                    <div className="mb-4 flex items-center justify-between rounded-lg bg-muted/50 p-4">
                      <span className="font-semibold">Total:</span>
                      <span className="text-2xl font-bold">
                        {currency}
                        {totalPrice.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <Button onClick={() => setCheckoutStep("checkout")} disabled={cart.length === 0} className="w-full">
                    Proceed to Checkout
                  </Button>
                  <DrawerClose asChild>
                    <Button variant="outline" className="w-full bg-transparent">
                      Continue Shopping
                    </Button>
                  </DrawerClose>
                </>
              ) : (
                <Button variant="outline" onClick={() => setCheckoutStep("cart")} className="w-full">
                  Back to Cart
                </Button>
              )}
            </DrawerFooter>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  )
}
