"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import type { Product } from "@/lib/store"

interface ProductOptionsDialogProps {
  product: Product | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddToCart: (product: Product, options: { color?: string; size?: string }) => void
  onBuyNow?: (product: Product, options: { color?: string; size?: string }) => void
  currency?: string
}

export function ProductOptionsDialog({
  product,
  open,
  onOpenChange,
  onAddToCart,
  onBuyNow,
  currency = "Nle",
}: ProductOptionsDialogProps) {
  const [color, setColor] = useState<string>("")
  const [size, setSize] = useState<string>("")

  useEffect(() => {
    if (open && product) {
      setColor(product.colors && product.colors.length > 0 ? product.colors[0] : "")
      setSize(product.sizes && product.sizes.length > 0 ? product.sizes[0] : "")
    }
  }, [open, product])

  if (!product) return null

  const handleAddToCart = () => {
    onAddToCart(product, {
      color: product.colors && product.colors.length > 0 ? color : undefined,
      size: product.sizes && product.sizes.length > 0 ? size : undefined,
    })
    onOpenChange(false)
  }

  const handleBuyNow = () => {
    if (onBuyNow) {
      onBuyNow(product, {
        color: product.colors && product.colors.length > 0 ? color : undefined,
        size: product.sizes && product.sizes.length > 0 ? size : undefined,
      })
      onOpenChange(false)
    }
  }

  const hasColors = product.colors && product.colors.length > 0
  const hasSizes = product.sizes && product.sizes.length > 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{product.name}</DialogTitle>
          <DialogDescription>Customize your order</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="flex items-center gap-4">
            <div className="h-24 w-24 overflow-hidden rounded-md border">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-xl font-bold">
                {currency}
                {product.price.toFixed(2)}
              </p>
              <p className="text-sm text-muted-foreground">{product.stock} in stock</p>
            </div>
          </div>

          {hasColors && (
            <div className="space-y-2">
              <Label>Color</Label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <Button
                    key={c}
                    variant={color === c ? "default" : "outline"}
                    size="sm"
                    onClick={() => setColor(c)}
                    className="min-w-[60px]"
                  >
                    {c}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {hasSizes && (
            <div className="space-y-2">
              <Label>Size</Label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <Button
                    key={s}
                    variant={size === s ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSize(s)}
                    className="min-w-[50px]"
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {!hasColors && !hasSizes && (
            <p className="text-muted-foreground">No customization options available for this product.</p>
          )}
        </div>
        <DialogFooter className="flex-col gap-2 sm:flex-row">
          <Button onClick={handleAddToCart} variant="outline" className="w-full sm:w-1/2 bg-transparent">
            Add to Cart
          </Button>
          <Button onClick={handleBuyNow} className="w-full sm:w-1/2 bg-blue-600 hover:bg-blue-700 text-white">
            Buy Now
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
