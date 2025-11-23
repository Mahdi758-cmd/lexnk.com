"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Plus,
  Settings,
  Users,
  MessageSquare,
  CreditCard,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  getProducts,
  getOrders,
  getCurrentUser,
  getSettings,
  getSignInActivities,
  getProductRequests,
  type Product,
  type Order,
  type ProductRequest,
} from "@/lib/store"
import { AddProductDialog } from "@/components/admin/add-product-dialog"
import { ProductList } from "@/components/admin/product-list"
import { OrderList } from "@/components/admin/order-list"
import { SettingsPanel } from "@/components/admin/settings-panel"
import { RecentSignIns } from "@/components/admin/recent-sign-ins"
import { ProductRequestList } from "@/components/admin/product-request-list"

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [requests, setRequests] = useState<ProductRequest[]>([])
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [activeView, setActiveView] = useState<
    "overview" | "products" | "orders" | "signins" | "settings" | "requests"
  >("overview")
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const settings = getSettings()

  useEffect(() => {
    const user = getCurrentUser()
    if (!user || user.role !== "admin") {
      router.push("/login")
      return
    }
    setIsLoading(false)
  }, [router])

  useEffect(() => {
    setProducts(getProducts())
    setOrders(getOrders())
    setRequests(getProductRequests())
  }, [])

  const refreshData = () => {
    setProducts(getProducts())
    setOrders(getOrders())
    setRequests(getProductRequests())
  }

  const totalRevenue = orders.filter((o) => o.status === "completed").reduce((sum, order) => sum + order.totalPrice, 0)
  const pendingOrders = orders.filter((o) => o.status === "pending").length
  const pendingRequests = requests.filter((r) => r.status === "pending").length
  const recentSignIns = getSignInActivities()

  if (isLoading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100 dark:from-sky-900/20 dark:via-gray-900 dark:to-sky-900/20">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-sky-50/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="flex h-16 items-center border-b px-6 bg-gradient-to-r from-sky-400 to-blue-500">
          <h1 className="text-xl font-bold text-white">L€x~Nink$• Admin</h1>
        </div>
        <nav className="space-y-2 p-4">
          <Button
            variant={activeView === "overview" ? "secondary" : "ghost"}
            className="w-full justify-start hover:text-red-500 hover:bg-red-50"
            onClick={() => setActiveView("overview")}
          >
            <TrendingUp className="mr-2 h-4 w-4" />
            Overview
          </Button>
          <Button
            variant={activeView === "products" ? "secondary" : "ghost"}
            className="w-full justify-start hover:text-red-500 hover:bg-red-50"
            onClick={() => setActiveView("products")}
          >
            <Package className="mr-2 h-4 w-4" />
            Products
          </Button>
          <Button
            variant={activeView === "orders" ? "secondary" : "ghost"}
            className="w-full justify-start hover:text-red-500 hover:bg-red-50"
            onClick={() => setActiveView("orders")}
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            Orders
          </Button>
          <Button
            variant={activeView === "requests" ? "secondary" : "ghost"}
            className="w-full justify-start hover:text-red-500 hover:bg-red-50"
            onClick={() => setActiveView("requests")}
          >
            <MessageSquare className="mr-2 h-4 w-4" />
            Requests
            {pendingRequests > 0 && (
              <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">{pendingRequests}</span>
            )}
          </Button>
          <Button
            variant={activeView === "signins" ? "secondary" : "ghost"}
            className="w-full justify-start hover:text-red-500 hover:bg-red-50"
            onClick={() => setActiveView("signins")}
          >
            <Users className="mr-2 h-4 w-4" />
            Recent Sign-ins
          </Button>
          <Button
            variant={activeView === "settings" ? "secondary" : "ghost"}
            className="w-full justify-start hover:text-red-500 hover:bg-red-50"
            onClick={() => setActiveView("settings")}
          >
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </nav>
        <div className="absolute bottom-4 left-4 right-4">
          <Button asChild variant="default" className="w-full bg-red-500 hover:bg-red-600 text-white">
            <a href="/">View Storefront</a>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <header className="flex h-16 items-center justify-between border-b px-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
          <h2 className="text-2xl font-semibold text-blue-600">
            {activeView === "overview" && "Dashboard Overview"}
            {activeView === "products" && "Product Management"}
            {activeView === "orders" && "Order Management"}
            {activeView === "requests" && "Product Requests"}
            {activeView === "signins" && "Recent Sign-ins"}
            {activeView === "settings" && "Store Settings"}
          </h2>
          {activeView === "products" && (
            <Button onClick={() => setShowAddProduct(true)} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          )}
        </header>

        <div className="p-6">
          {activeView === "overview" && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid gap-4 md:grid-cols-4">
                <Card className="border-l-4 border-l-blue-500 shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                    <Package className="h-4 w-4 text-blue-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">{products.length}</div>
                    <p className="text-xs text-muted-foreground">Active in store</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-red-500 shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
                    <ShoppingBag className="h-4 w-4 text-red-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">{pendingOrders}</div>
                    <p className="text-xs text-muted-foreground">Awaiting processing</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-sky-500 shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Requests</CardTitle>
                    <MessageSquare className="h-4 w-4 text-sky-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-sky-600">{pendingRequests}</div>
                    <p className="text-xs text-muted-foreground">Pending review</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-green-500 shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      {settings.currency}
                      {totalRevenue.toFixed(2)}
                    </div>
                    <p className="text-xs text-muted-foreground">From completed orders</p>
                  </CardContent>
                </Card>
              </div>

              {/* Payment Methods Status */}
              <Card className="border-l-4 border-l-orange-500 shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-medium flex items-center">
                    <CreditCard className="mr-2 h-5 w-5 text-orange-500" />
                    Active Payment Methods
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg border p-3 bg-orange-50 dark:bg-orange-900/10">
                      <p className="text-sm font-medium text-orange-700 dark:text-orange-300">Orange Money</p>
                      <p className="text-lg font-bold">{settings.orangeMoney || "Not Set"}</p>
                    </div>
                    <div className="rounded-lg border p-3 bg-red-50 dark:bg-red-900/10">
                      <p className="text-sm font-medium text-red-700 dark:text-red-300">Africell Money</p>
                      <p className="text-lg font-bold">{settings.africellMoney || "Not Set"}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Button variant="outline" size="sm" onClick={() => setActiveView("settings")}>
                      Configure Payment Numbers
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="border border-sky-100 shadow-sm">
                <CardHeader>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Latest customer purchases</CardDescription>
                </CardHeader>
                <CardContent>
                  {orders.length === 0 ? (
                    <p className="text-center text-muted-foreground">No orders yet</p>
                  ) : (
                    <div className="space-y-4">
                      {orders.slice(0, 5).map((order) => (
                        <div key={order.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                          <div>
                            <p className="font-medium">{order.productName}</p>
                            <p className="text-sm text-muted-foreground">{order.customerEmail}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-purple-600">
                              {settings.currency}
                              {order.totalPrice.toFixed(2)}
                            </p>
                            <p className="text-sm capitalize text-muted-foreground">{order.status}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {activeView === "products" && <ProductList products={products} onUpdate={refreshData} />}

          {activeView === "orders" && <OrderList orders={orders} products={products} onUpdate={refreshData} />}

          {activeView === "requests" && <ProductRequestList requests={requests} onUpdate={refreshData} />}

          {activeView === "signins" && <RecentSignIns activities={recentSignIns} />}

          {activeView === "settings" && <SettingsPanel onUpdate={refreshData} />}
        </div>
      </main>

      <AddProductDialog open={showAddProduct} onOpenChange={setShowAddProduct} onSuccess={refreshData} />
    </div>
  )
}
