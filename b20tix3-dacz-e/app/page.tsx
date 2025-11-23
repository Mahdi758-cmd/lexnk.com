"use client"

import { useEffect, useState } from "react"
import { ShoppingCart, User, LogOut, Search, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getProducts, getCurrentUser, logout, getSettings, type Product, type User as UserType } from "@/lib/store"
import { ProductCard } from "@/components/storefront/product-card"
import { CartDrawer } from "@/components/storefront/cart-drawer"
import { ProductOptionsDialog } from "@/components/storefront/product-options-dialog"
import { RequestProductDialog } from "@/components/storefront/request-product-dialog"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

export default function StorefrontPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<
    { product: Product; quantity: number; selectedColor?: string; selectedSize?: string }[]
  >([])
  const [cartOpen, setCartOpen] = useState(false)
  const [drawerStep, setDrawerStep] = useState<"cart" | "checkout">("cart")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [requestOpen, setRequestOpen] = useState(false)
  const [user, setUser] = useState<UserType | null>(null)
  const [settings, setSettings] = useState(getSettings())
  const router = useRouter()

  useEffect(() => {
    setProducts(getProducts())
    setUser(getCurrentUser())
    setSettings(getSettings())
  }, [])

  const addToCart = (product: Product, options: { color?: string; size?: string } = {}) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id && item.selectedColor === options.color && item.selectedSize === options.size,
      )

      if (existingItemIndex !== -1) {
        const newCart = [...prevCart]
        newCart[existingItemIndex].quantity += 1
        return newCart
      }
      return [
        ...prevCart,
        {
          product,
          quantity: 1,
          selectedColor: options.color,
          selectedSize: options.size,
        },
      ]
    })
    setDrawerStep("cart")
    setCartOpen(true)
  }

  const buyNow = (product: Product, options: { color?: string; size?: string } = {}) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id && item.selectedColor === options.color && item.selectedSize === options.size,
      )

      if (existingItemIndex !== -1) {
        const newCart = [...prevCart]
        newCart[existingItemIndex].quantity += 1
        return newCart
      }
      return [
        ...prevCart,
        {
          product,
          quantity: 1,
          selectedColor: options.color,
          selectedSize: options.size,
        },
      ]
    })
    setDrawerStep("checkout")
    setCartOpen(true)
  }

  const handleProductClick = (product: Product) => {
    if ((product.colors && product.colors.length > 0) || (product.sizes && product.sizes.length > 0)) {
      setSelectedProduct(product)
    } else {
      addToCart(product)
    }
  }

  const handleBuyNow = (product: Product) => {
    if ((product.colors && product.colors.length > 0) || (product.sizes && product.sizes.length > 0)) {
      setSelectedProduct(product)
    } else {
      buyNow(product)
    }
  }

  const handleLogout = () => {
    logout()
    setUser(null)
    router.push("/login")
  }

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4, ease: "easeInOut" }}
              whileHover={{ scale: 1.1, rotate: 5, y: -2 }}
              className="relative cursor-pointer"
              onClick={() => router.push("/")}
            >
              {settings.logo ? (
                <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-sky-400 bg-white">
                  <img src={settings.logo || "/placeholder.svg"} alt="Logo" className="h-full w-full object-cover" />
                </div>
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-white font-bold text-sm shadow-md">
                  {settings.siteName.charAt(0)}
                </div>
              )}
            </motion.div>
            <h1 className="text-2xl font-bold text-slate-800">{settings.siteName}</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setRequestOpen(true)}>
              <Search className="h-4 w-4 mr-2" />
              Request Item
            </Button>

            {user?.role === "admin" && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/admin")}
                className="text-slate-600 hover:text-sky-600 hover:bg-sky-50"
              >
                <Store className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            )}

            {user ? (
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => router.push("/login")}>
                <User className="h-4 w-4 mr-2" />
                Sign In
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={() => setCartOpen(true)} className="relative">
              <ShoppingCart className="h-4 w-4" />
              {cartItemCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  {cartItemCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section with Logo */}
      <section className="border-b bg-gradient-to-b from-slate-50 to-sky-50/50 px-4 py-16">
        <div className="container mx-auto text-center">
          <div className="mx-auto mb-8 flex h-40 w-40 items-center justify-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 6, ease: "easeInOut" }}
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="h-full w-full cursor-pointer"
            >
              {settings.logo ? (
                <div className="h-full w-full overflow-hidden rounded-full border-4 border-white bg-white shadow-xl ring-4 ring-sky-100">
                  <img
                    src={settings.logo || "/placeholder.svg"}
                    alt="Store Logo"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full border-4 border-dashed border-sky-200 bg-white shadow-lg">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-sky-500">{settings.siteName}</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
          <h2 className="mb-4 text-balance text-3xl font-bold text-slate-800 md:text-5xl">
            Discover Premium Streetwear
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-slate-600">
            Explore our curated collection of urban fashion. Quality craftsmanship meets contemporary design.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-12">
        <h3 className="mb-8 text-2xl font-bold text-slate-800">Our Collection</h3>
        {products.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50/50">
            <p className="text-lg text-slate-500">No products available yet</p>
            <p className="text-sm text-slate-400">Check back soon for new arrivals!</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products
              .filter((p) => p.stock > 0)
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleProductClick}
                  onBuyNow={handleBuyNow}
                  currency={settings.currency}
                />
              ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t bg-white px-4 py-8">
        <div className="container mx-auto text-center text-sm text-slate-500">
          <p>&copy; 2025 {settings.siteName}. All rights reserved.</p>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        cart={cart}
        onUpdateCart={setCart}
        user={user}
        currency={settings.currency}
        paymentMethods={{
          orangeMoney: settings.orangeMoney,
          africellMoney: settings.africellMoney,
        }}
        defaultCheckoutStep={drawerStep}
      />

      <ProductOptionsDialog
        product={selectedProduct}
        open={!!selectedProduct}
        onOpenChange={(open) => !open && setSelectedProduct(null)}
        onAddToCart={addToCart}
        onBuyNow={buyNow}
        currency={settings.currency}
      />

      <RequestProductDialog open={requestOpen} onOpenChange={setRequestOpen} userEmail={user?.email} />
    </div>
  )
}
