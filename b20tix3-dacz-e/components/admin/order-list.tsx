"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { updateOrderStatus, type Order, type Product } from "@/lib/store"

interface OrderListProps {
  orders: Order[]
  products: Product[]
  onUpdate: () => void
}

export function OrderList({ orders, onUpdate }: OrderListProps) {
  const handleStatusChange = (orderId: string, status: Order["status"]) => {
    updateOrderStatus(orderId, status)
    onUpdate()
  }

  if (orders.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <p className="text-muted-foreground">No orders yet. They will appear here when customers make purchases.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Card key={order.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{order.productName}</CardTitle>
                <p className="text-sm text-muted-foreground">Order #{order.id}</p>
              </div>
              <Badge
                variant={
                  order.status === "completed" ? "default" : order.status === "cancelled" ? "destructive" : "secondary"
                }
              >
                {order.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Customer</p>
                  <p className="font-medium">{order.customerEmail}</p>
                  {order.customerPhone && <p className="text-xs text-muted-foreground">{order.customerPhone}</p>}
                </div>
                <div>
                  <p className="text-muted-foreground">Quantity</p>
                  <p className="font-medium">{order.quantity}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Total Price</p>
                  <p className="font-medium">Nle {order.totalPrice.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                {order.paymentMethod && (
                  <div className="col-span-2 mt-2 rounded bg-muted/50 p-2">
                    <p className="text-xs font-semibold text-muted-foreground mb-1">Payment Details</p>
                    <div className="flex justify-between items-center text-sm">
                      <span
                        className={
                          order.paymentMethod === "Orange Money"
                            ? "text-orange-600 font-medium"
                            : "text-red-600 font-medium"
                        }
                      >
                        {order.paymentMethod}
                      </span>
                      <span className="font-mono">{order.paymentPhoneNumber}</span>
                    </div>
                  </div>
                )}
              </div>

              {order.status === "pending" && (
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleStatusChange(order.id, "completed")}>
                    Mark Completed
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleStatusChange(order.id, "cancelled")}>
                    Cancel Order
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
