"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  X,
  ShoppingBag,
  Truck,
  MapPin,
  Phone,
  HelpCircle,
  Clock,
  CheckCircle,
  AlertCircle,
  Star,
  ChevronRight,
  Map,
  MessageCircle,
  BookOpen,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { UserGuideModal } from "./user-guide-modal"

interface UserProfileSidebarProps {
  isOpen: boolean
  onClose: () => void
}

interface Order {
  id: string
  restaurant: string
  items: Array<{ name: string; quantity: number; price: number }>
  total: number
  date: string
  status: "completed" | "pending" | "cancelled"
  type: "delivery" | "dine-in" | "takeaway"
}

interface CurrentOrder {
  id: string
  restaurant: string
  items: string[]
  total: number
  status: "preparing" | "ready" | "on-the-way" | "delivered"
  deliveryBoy?: {
    name: string
    phone: string
    vehicle: string
    lat: number
    lng: number
  }
  estimatedTime: string
}

interface Payment {
  id: string
  date: string
  amount: number
  method: string
  status: "completed" | "pending"
  orderId: string
}

export function UserProfileSidebar({ isOpen, onClose }: UserProfileSidebarProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("current-orders")
  const [showMap, setShowMap] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<CurrentOrder | null>(null)
  const [reorderLoading, setReorderLoading] = useState(false)
  const [isGuideOpen, setIsGuideOpen] = useState(false)

  const currentOrders: CurrentOrder[] = [
    {
      id: "ORD-001",
      restaurant: "Spice Garden Restaurant",
      items: ["Butter Chicken", "Naan", "Lassi"],
      total: 450,
      status: "on-the-way",
      deliveryBoy: {
        name: "Raj Kumar",
        phone: "+91 98765 43210",
        vehicle: "Bike - DL01AB1234",
        lat: 28.5355,
        lng: 77.391,
      },
      estimatedTime: "15 mins",
    },
  ]

  const orderHistory: Order[] = [
    {
      id: "ORD-002",
      restaurant: "Spice Garden Restaurant",
      items: [
        { name: "Biryani", quantity: 1, price: 250 },
        { name: "Raita", quantity: 1, price: 70 },
      ],
      total: 320,
      date: "2025-10-24",
      status: "completed",
      type: "delivery",
    },
    {
      id: "ORD-003",
      restaurant: "Spice Garden Restaurant",
      items: [
        { name: "Paneer Tikka", quantity: 1, price: 180 },
        { name: "Naan", quantity: 2, price: 100 },
      ],
      total: 280,
      date: "2025-10-23",
      status: "completed",
      type: "dine-in",
    },
    {
      id: "ORD-004",
      restaurant: "Spice Garden Restaurant",
      items: [
        { name: "Dal Makhani", quantity: 1, price: 180 },
        { name: "Rice", quantity: 1, price: 70 },
      ],
      total: 250,
      date: "2025-10-22",
      status: "completed",
      type: "takeaway",
    },
  ]

  const paymentHistory: Payment[] = [
    {
      id: "PAY-001",
      date: "2025-10-24",
      amount: 450,
      method: "Paytm",
      status: "completed",
      orderId: "ORD-001",
    },
    {
      id: "PAY-002",
      date: "2025-10-24",
      amount: 320,
      method: "Credit Card",
      status: "completed",
      orderId: "ORD-002",
    },
    {
      id: "PAY-003",
      date: "2025-10-23",
      amount: 280,
      method: "Debit Card",
      status: "completed",
      orderId: "ORD-003",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
      case "delivered":
      case "ready":
        return "bg-green-100 text-green-800"
      case "pending":
      case "preparing":
        return "bg-yellow-100 text-yellow-800"
      case "on-the-way":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
      case "delivered":
        return <CheckCircle className="w-4 h-4" />
      case "on-the-way":
        return <Truck className="w-4 h-4" />
      case "preparing":
        return <Clock className="w-4 h-4" />
      case "cancelled":
        return <AlertCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const totalSpent = paymentHistory.reduce((sum, payment) => sum + payment.amount, 0)

  const handleReorder = async (order: Order) => {
    setReorderLoading(true)
    try {
      const cartItems = order.items.map((item) => ({
        id: `${item.name}-${Date.now()}`,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        restaurant: order.restaurant,
      }))

      const existingCart = localStorage.getItem("cart")
      const currentCart = existingCart ? JSON.parse(existingCart) : []
      const updatedCart = [...currentCart, ...cartItems]

      localStorage.setItem("cart", JSON.stringify(updatedCart))
      localStorage.setItem("reorderRestaurant", order.restaurant)
      localStorage.setItem("reorderOrderId", order.id)

      console.log("[v0] Reorder items added to cart:", updatedCart)

      onClose()
      router.push(
        `/${order.type === "delivery" ? "delivery" : order.type === "takeaway" ? "takeaway" : "table/1"}?reorder=true`,
      )
    } catch (error) {
      console.error("[v0] Reorder error:", error)
    } finally {
      setReorderLoading(false)
    }
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-screen w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="sticky top-0 bg-white border-b-2 border-primary/20 p-4 flex items-center justify-between z-30 shadow-sm">
          <h2 className="text-xl font-bold text-foreground">My Profile</h2>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsGuideOpen(true)}
              className="h-8 w-8 hover:bg-primary/10"
              title="User Guide"
            >
              <BookOpen className="w-5 h-5 text-primary" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-4 bg-gradient-to-b from-primary/5 to-transparent border-b-2 border-primary/10">
          <Card className="bg-white border-2 border-primary/20 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center gap-4 mb-4 pb-4 border-b-2 border-primary/10">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                  JD
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">John Doe</h3>
                  <p className="text-sm text-muted-foreground">john@example.com</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
                  <p className="text-xs text-muted-foreground font-medium">Total Orders</p>
                  <p className="font-bold text-lg text-primary mt-1">{orderHistory.length}</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                  <p className="text-xs text-muted-foreground font-medium">Total Spent</p>
                  <p className="font-bold text-lg text-green-600 mt-1">₹{totalSpent}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="px-4 py-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6 bg-gray-100 p-1 rounded-lg">
              <TabsTrigger
                value="current-orders"
                className="text-xs font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Current
              </TabsTrigger>
              <TabsTrigger
                value="history"
                className="text-xs font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                History
              </TabsTrigger>
              <TabsTrigger
                value="payments"
                className="text-xs font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Payments
              </TabsTrigger>
              <TabsTrigger
                value="support"
                className="text-xs font-medium data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Support
              </TabsTrigger>
            </TabsList>

            {/* Current Orders Tab */}
            <TabsContent value="current-orders" className="space-y-4 mt-0">
              {currentOrders.length > 0 ? (
                currentOrders.map((order) => (
                  <Card
                    key={order.id}
                    className="border-2 border-primary/20 hover:shadow-lg transition-all duration-200 hover:border-primary/40"
                  >
                    <CardHeader className="pb-3 border-b-2 border-primary/10">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <CardTitle className="text-base text-foreground">{order.restaurant}</CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">Order #{order.id}</p>
                        </div>
                        <Badge className={`${getStatusColor(order.status)} font-medium`}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(order.status)}
                            {order.status.replace("-", " ")}
                          </span>
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4 pt-4">
                      <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                        <p className="text-sm font-bold text-foreground mb-2">Items:</p>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {order.items.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/10">
                        <span className="font-bold text-primary">₹{order.total}</span>
                        <span className="text-sm text-muted-foreground font-medium">ETA: {order.estimatedTime}</span>
                      </div>

                      {order.deliveryBoy && (
                        <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200 space-y-3">
                          <p className="text-sm font-bold text-blue-900">Delivery Boy</p>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-bold text-foreground">{order.deliveryBoy.name}</p>
                              <p className="text-xs text-muted-foreground mt-1">{order.deliveryBoy.vehicle}</p>
                            </div>
                            <Button
                              size="sm"
                              className="bg-blue-600 hover:bg-blue-700 text-white"
                              onClick={() => window.open(`tel:${order.deliveryBoy?.phone}`)}
                            >
                              <Phone className="w-4 h-4 mr-1" />
                              Call
                            </Button>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          size="sm"
                          className="bg-primary hover:bg-primary/90 text-white w-full"
                          onClick={() => {
                            setSelectedOrder(order)
                            setShowMap(true)
                          }}
                        >
                          <Map className="w-4 h-4 mr-1" />
                          Track
                        </Button>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white w-full">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          Chat
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="border-2 border-dashed border-gray-300">
                  <CardContent className="p-8 text-center">
                    <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
                    <p className="text-muted-foreground font-medium">No active orders</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Order History Tab */}
            <TabsContent value="history" className="space-y-3 mt-0">
              {orderHistory.map((order) => (
                <Card
                  key={order.id}
                  className="border-2 border-gray-200 hover:shadow-md transition-all duration-200 hover:border-primary/30 group"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3 pb-3 border-b-2 border-gray-100">
                      <div>
                        <p className="font-bold text-foreground">{order.restaurant}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {order.date} • <span className="capitalize font-medium">{order.type}</span>
                        </p>
                      </div>
                      <Badge className={`${getStatusColor(order.status)} font-medium`}>{order.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 bg-gray-50 p-2 rounded border border-gray-200">
                      {order.items.map((item) => `${item.name} (x${item.quantity})`).join(", ")}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-primary">₹{order.total}</span>
                      <Button
                        size="sm"
                        className="bg-primary hover:bg-primary/90 text-white group-hover:shadow-md transition-all"
                        onClick={() => handleReorder(order)}
                        disabled={reorderLoading}
                      >
                        {reorderLoading ? "Adding..." : "Reorder"}
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Payments Tab */}
            <TabsContent value="payments" className="space-y-3 mt-0">
              <Card className="bg-gradient-to-br from-green-50 to-green-50/50 border-2 border-green-200">
                <CardContent className="p-5">
                  <p className="text-sm text-muted-foreground font-medium mb-2">Total Spent</p>
                  <p className="text-4xl font-bold text-green-600">₹{totalSpent}</p>
                </CardContent>
              </Card>

              {paymentHistory.map((payment) => {
                const relatedOrder = orderHistory.find((order) => order.id === payment.orderId)
                return (
                  <Card
                    key={payment.id}
                    className="border-2 border-gray-200 hover:shadow-md transition-all duration-200 hover:border-primary/30 overflow-hidden"
                  >
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-center justify-between pb-3 border-b-2 border-gray-100">
                        <div>
                          <p className="font-bold text-foreground text-base">{payment.method}</p>
                          <p className="text-xs text-muted-foreground mt-1">{payment.date}</p>
                        </div>
                        <Badge className={`${getStatusColor(payment.status)} font-medium`}>{payment.status}</Badge>
                      </div>

                      {/* Order Details */}
                      {relatedOrder && (
                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2">
                          <p className="text-sm font-bold text-foreground">Order Details</p>
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">
                              <span className="font-medium">Restaurant:</span> {relatedOrder.restaurant}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              <span className="font-medium">Type:</span>{" "}
                              <span className="capitalize">{relatedOrder.type}</span>
                            </p>
                            <p className="text-xs text-muted-foreground">
                              <span className="font-medium">Items:</span>{" "}
                              {relatedOrder.items.map((item) => `${item.name} (x${item.quantity})`).join(", ")}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Payment Summary */}
                      <div className="bg-primary/5 p-3 rounded-lg border border-primary/10 flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">Order #{payment.orderId}</p>
                          <p className="text-sm font-bold text-foreground mt-1">Amount Paid</p>
                        </div>
                        <span className="font-bold text-lg text-primary">₹{payment.amount}</span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </TabsContent>

            {/* Support Tab */}
            <TabsContent value="support" className="space-y-3 mt-0">
              <Card className="border-2 border-blue-200 hover:shadow-lg transition-all duration-200 cursor-pointer group">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform group-hover:bg-blue-200">
                      <HelpCircle className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-foreground">Help Center</p>
                      <p className="text-xs text-muted-foreground mt-1">FAQs and support articles</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-200 hover:shadow-lg transition-all duration-200 cursor-pointer group">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform group-hover:bg-green-200">
                      <MessageCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-foreground">Contact Support</p>
                      <p className="text-xs text-muted-foreground mt-1">Chat with our team</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-200 hover:shadow-lg transition-all duration-200 cursor-pointer group">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform group-hover:bg-purple-200">
                      <Phone className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-foreground">Call Us</p>
                      <p className="text-xs text-muted-foreground mt-1">+91 1234 567 890</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-orange-200 hover:shadow-lg transition-all duration-200 cursor-pointer group">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform group-hover:bg-orange-200">
                      <Star className="w-6 h-6 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-foreground">Rate Us</p>
                      <p className="text-xs text-muted-foreground mt-1">Share your feedback</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Map Modal */}
      {showMap && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md animate-in fade-in zoom-in-95 border-2 border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b-2 border-primary/10">
              <CardTitle>Track Delivery</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setShowMap(false)}>
                <X className="w-5 h-5" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                  <p className="text-sm text-muted-foreground font-medium">Map integration coming soon</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Lat: {selectedOrder.deliveryBoy?.lat}, Lng: {selectedOrder.deliveryBoy?.lng}
                  </p>
                </div>
              </div>

              {selectedOrder.deliveryBoy && (
                <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                  <p className="text-sm font-bold text-blue-900 mb-2">Delivery Boy Location</p>
                  <p className="text-sm text-foreground">
                    <strong>{selectedOrder.deliveryBoy.name}</strong> is on the way
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">Vehicle: {selectedOrder.deliveryBoy.vehicle}</p>
                </div>
              )}

              <Button
                className="w-full bg-primary hover:bg-primary/90 text-white"
                onClick={() => window.open(`tel:${selectedOrder.deliveryBoy?.phone}`)}
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Delivery Boy
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* User Guide Modal */}
      <UserGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </>
  )
}
