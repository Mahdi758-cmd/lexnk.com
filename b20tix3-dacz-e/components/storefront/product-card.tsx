"use client"

import { ShoppingCart } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/store"

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
  onBuyNow?: (product: Product) => void
  currency?: string
}

export function ProductCard({ product, onAddToCart, onBuyNow, currency = "Nle" }: ProductCardProps) {
  const hasOptions = (product.colors && product.colors.length > 0) || (product.sizes && product.sizes.length > 0)

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <CardContent className="p-0">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {product.stock < 10 && product.stock > 0 && (
            <Badge variant="secondary" className="absolute right-2 top-2">
              Only {product.stock} left
            </Badge>
          )}
        </div>
        <div className="p-4">
          <p className="mb-1 text-xs text-muted-foreground">{product.category}</p>
          <h3 className="mb-2 font-semibold">{product.name}</h3>
          <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
          {hasOptions && (
            <div className="mb-4 flex flex-wrap gap-1">
              {product.colors && product.colors.length > 0 && (
                <Badge variant="outline" className="text-xs font-normal">
                  {product.colors.length} Colors
                </Badge>
              )}
              {product.sizes && product.sizes.length > 0 && (
                <Badge variant="outline" className="text-xs font-normal">
                  {product.sizes.length} Sizes
                </Badge>
              )}
            </div>
          )}
          <div className="flex items-center justify-between">
            <p className="text-xl font-bold">
              {currency}
              {product.price.toFixed(2)}
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 grid gap-2">
        <Button
          className="w-full"
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
          variant="outline"
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {hasOptions ? "Select Options" : "Add to Cart"}
        </Button>
        <Button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          onClick={() => onBuyNow?.(product)}
          disabled={product.stock === 0}
        >
          Buy Now
        </Button>
      </CardFooter>
    </Card>
  )
}
