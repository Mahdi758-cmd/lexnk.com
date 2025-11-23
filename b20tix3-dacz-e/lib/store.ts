"use client"

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  stock: number
  colors: string[]
  sizes: string[]
  createdAt: string
}

export interface Order {
  id: string
  productId: string
  productName: string
  quantity: number
  totalPrice: number
  customerEmail: string
  customerId: string
  customerPhone?: string
  paymentMethod?: "Orange Money" | "Africell Money"
  paymentPhoneNumber?: string
  color?: string
  size?: string
  status: "pending" | "completed" | "cancelled"
  createdAt: string
}

export interface ProductRequest {
  id: string
  productName: string
  description: string
  customerEmail: string
  status: "pending" | "fulfilled" | "rejected"
  createdAt: string
}

export interface User {
  id: string
  email: string
  password: string
  name: string
  role: "buyer" | "admin"
  createdAt: string
}

export interface Settings {
  logo: string | null
  siteName: string
  currency: string
  theme: "light" | "dark"
  orangeMoney?: string
  africellMoney?: string
}

export interface SignInActivity {
  id: string
  userId: string
  userName: string
  userEmail: string
  role: "buyer" | "admin"
  timestamp: string
}

// Product Management
export const getProducts = (): Product[] => {
  if (typeof window === "undefined") return []
  const products = localStorage.getItem("ninks_products")
  return products ? JSON.parse(products) : []
}

export const saveProducts = (products: Product[]) => {
  localStorage.setItem("ninks_products", JSON.stringify(products))
}

export const addProduct = (product: Omit<Product, "id" | "createdAt">) => {
  const products = getProducts()
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  products.push(newProduct)
  saveProducts(products)
  return newProduct
}

export const updateProduct = (id: string, updates: Partial<Product>) => {
  const products = getProducts()
  const index = products.findIndex((p) => p.id === id)
  if (index !== -1) {
    products[index] = { ...products[index], ...updates }
    saveProducts(products)
  }
}

export const deleteProduct = (id: string) => {
  const products = getProducts().filter((p) => p.id !== id)
  saveProducts(products)
}

// Settings Management
export const getSettings = (): Settings => {
  if (typeof window === "undefined")
    return {
      logo: null,
      siteName: "L€x~Nink$•",
      currency: "Nle",
      theme: "light",
      orangeMoney: "+232 76 000 000",
      africellMoney: "+232 77 000 000",
    }
  const settings = localStorage.getItem("ninks_settings")
  return settings
    ? JSON.parse(settings)
    : {
        logo: null,
        siteName: "L€x~Nink$•",
        currency: "Nle",
        theme: "light",
        orangeMoney: "+232 76 000 000",
        africellMoney: "+232 77 000 000",
      }
}

export const saveSettings = (settings: Settings) => {
  localStorage.setItem("ninks_settings", JSON.stringify(settings))
}

// User Management
export const getUsers = (): User[] => {
  if (typeof window === "undefined") return []
  const users = localStorage.getItem("ninks_users")
  return users ? JSON.parse(users) : []
}

export const saveUsers = (users: User[]) => {
  localStorage.setItem("ninks_users", JSON.stringify(users))
}

export const registerUser = (
  email: string,
  password: string,
  name: string,
  role: "buyer" | "admin" = "buyer",
): User => {
  const users = getUsers()
  const newUser: User = {
    id: Date.now().toString(),
    email,
    password, // In production, hash this!
    name,
    role,
    createdAt: new Date().toISOString(),
  }
  users.push(newUser)
  saveUsers(users)
  return newUser
}

export const loginUser = (email: string, password: string): User | null => {
  const users = getUsers()
  const user = users.find((u) => u.email === email && u.password === password)
  if (user) {
    addSignInActivity(user)
  }
  return user || null
}

export const getCurrentUser = (): User | null => {
  if (typeof window === "undefined") return null
  const userId = localStorage.getItem("ninks_current_user")
  if (!userId) return null
  const users = getUsers()
  return users.find((u) => u.id === userId) || null
}

export const setCurrentUser = (userId: string | null) => {
  if (userId) {
    localStorage.setItem("ninks_current_user", userId)
  } else {
    localStorage.removeItem("ninks_current_user")
  }
}

export const logout = () => {
  localStorage.removeItem("ninks_current_user")
}

// Initialize default admin if none exists
export const ADMIN_CREDENTIALS = {
  email: "admin@lex.com",
  password: "admin123",
}

export const initializeAdmin = () => {
  const users = getUsers()
  const adminIndex = users.findIndex((u) => u.email === ADMIN_CREDENTIALS.email)

  if (adminIndex !== -1) {
    // Admin exists, ensure password is correct
    if (users[adminIndex].password !== ADMIN_CREDENTIALS.password) {
      users[adminIndex].password = ADMIN_CREDENTIALS.password
      saveUsers(users)
    }
  } else {
    // Create admin if not exists
    registerUser(ADMIN_CREDENTIALS.email, ADMIN_CREDENTIALS.password, "Admin", "admin")
  }
}

// Order Management
export const getOrders = (): Order[] => {
  if (typeof window === "undefined") return []
  const orders = localStorage.getItem("ninks_orders")
  return orders ? JSON.parse(orders) : []
}

export const saveOrders = (orders: Order[]) => {
  localStorage.setItem("ninks_orders", JSON.stringify(orders))
}

export const addOrder = (order: Omit<Order, "id" | "createdAt">) => {
  const orders = getOrders()
  const newOrder: Order = {
    ...order,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  orders.push(newOrder)
  saveOrders(orders)
  return newOrder
}

export const updateOrderStatus = (id: string, status: Order["status"]) => {
  const orders = getOrders()
  const index = orders.findIndex((o) => o.id === id)
  if (index !== -1) {
    orders[index].status = status
    saveOrders(orders)
  }
}

export const getOrdersByCustomer = (customerId: string): Order[] => {
  return getOrders().filter((o) => o.customerId === customerId)
}

// Product Request Management
export const getProductRequests = (): ProductRequest[] => {
  if (typeof window === "undefined") return []
  const requests = localStorage.getItem("ninks_product_requests")
  return requests ? JSON.parse(requests) : []
}

export const saveProductRequests = (requests: ProductRequest[]) => {
  localStorage.setItem("ninks_product_requests", JSON.stringify(requests))
}

export const addProductRequest = (request: Omit<ProductRequest, "id" | "createdAt" | "status">) => {
  const requests = getProductRequests()
  const newRequest: ProductRequest = {
    ...request,
    id: Date.now().toString(),
    status: "pending",
    createdAt: new Date().toISOString(),
  }
  requests.push(newRequest)
  saveProductRequests(requests)
  return newRequest
}

export const updateProductRequestStatus = (id: string, status: ProductRequest["status"]) => {
  const requests = getProductRequests()
  const index = requests.findIndex((r) => r.id === id)
  if (index !== -1) {
    requests[index].status = status
    saveProductRequests(requests)
  }
}

// SignIn Activity Management
export const getSignInActivities = (): SignInActivity[] => {
  if (typeof window === "undefined") return []
  const activities = localStorage.getItem("ninks_signin_activities")
  return activities ? JSON.parse(activities) : []
}

export const addSignInActivity = (user: User) => {
  const activities = getSignInActivities()
  const newActivity: SignInActivity = {
    id: Date.now().toString(),
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    role: user.role,
    timestamp: new Date().toISOString(),
  }

  const oneWeekAgo = new Date()
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)

  const updatedActivities = [newActivity, ...activities].filter((activity) => new Date(activity.timestamp) > oneWeekAgo)

  localStorage.setItem("ninks_signin_activities", JSON.stringify(updatedActivities))
}
