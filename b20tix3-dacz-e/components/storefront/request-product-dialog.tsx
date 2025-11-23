"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { addProductRequest } from "@/lib/store"
import { toast } from "@/hooks/use-toast"

interface RequestProductDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userEmail?: string
}

export function RequestProductDialog({ open, onOpenChange, userEmail }: RequestProductDialogProps) {
  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    email: userEmail || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    addProductRequest({
      productName: formData.productName,
      description: formData.description,
      customerEmail: formData.email,
    })

    toast({
      title: "Request Sent",
      description: "We've received your product request and will review it shortly.",
    })

    setFormData({
      productName: "",
      description: "",
      email: userEmail || "",
    })

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Request a Product</DialogTitle>
          <DialogDescription>
            Can't find what you're looking for? Let us know and we'll try to get it for you.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="req-name">Product Name</Label>
            <Input
              id="req-name"
              required
              value={formData.productName}
              onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
              placeholder="e.g. Vintage Denim Jacket"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="req-desc">Description (Size, Color, Brand, etc.)</Label>
            <Textarea
              id="req-desc"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Please describe exactly what you're looking for..."
              rows={4}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="req-email">Your Email</Label>
            <Input
              id="req-email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="you@example.com"
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Submit Request</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
