"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  X,
  ChevronRight,
  Utensils,
  Truck,
  ShoppingBag,
  Mic,
  MapPin,
  Clock,
  CreditCard,
  Users,
  Phone,
  MessageCircle,
  Star,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  ArrowRight,
  Play,
} from "lucide-react"

interface UserGuideModalProps {
  isOpen: boolean
  onClose: () => void
}

export function UserGuideModal({ isOpen, onClose }: UserGuideModalProps) {
  const [activeTab, setActiveTab] = useState("getting-started")
  const [expandedGuide, setExpandedGuide] = useState<string | null>("dine-in")
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0)

  if (!isOpen) return null

  const guides = [
    {
      id: "dine-in",
      title: "Dine-In Experience",
      icon: Utensils,
      color: "bg-red-100 text-red-600",
      gradient: "from-red-50 to-red-50/50",
      steps: [
        {
          number: 1,
          title: "Select Your Table",
          description: "Choose your table number from the available options on the home page",
          icon: ShoppingBag,
        },
        {
          number: 2,
          title: "Voice Ordering",
          description: "Use the microphone button to order items using your voice",
          icon: Mic,
        },
        {
          number: 3,
          title: "Instant Service",
          description: "Your order goes directly to the kitchen for quick preparation",
          icon: Clock,
        },
        {
          number: 4,
          title: "Payment",
          description: "Pay at your table using card, cash, or digital payment",
          icon: CreditCard,
        },
      ],
    },
    {
      id: "delivery",
      title: "Home Delivery",
      icon: Truck,
      color: "bg-green-100 text-green-600",
      gradient: "from-green-50 to-green-50/50",
      steps: [
        {
          number: 1,
          title: "Browse Menu",
          description: "View our complete menu and select your favorite items",
          icon: ShoppingBag,
        },
        {
          number: 2,
          title: "Add to Cart",
          description: "Add items to your cart and proceed to checkout",
          icon: ShoppingBag,
        },
        {
          number: 3,
          title: "Enter Address",
          description: "Provide your delivery address and contact details",
          icon: MapPin,
        },
        {
          number: 4,
          title: "Track Order",
          description: "Track your delivery boy in real-time on the map",
          icon: MapPin,
        },
        {
          number: 5,
          title: "Receive Order",
          description: "Get your food delivered hot and fresh to your doorstep",
          icon: CheckCircle2,
        },
      ],
    },
    {
      id: "takeaway",
      title: "Self-Order Takeaway",
      icon: ShoppingBag,
      color: "bg-amber-100 text-amber-600",
      gradient: "from-amber-50 to-amber-50/50",
      steps: [
        {
          number: 1,
          title: "Order Online",
          description: "Browse menu and place your order from home",
          icon: ShoppingBag,
        },
        {
          number: 2,
          title: "Pay Online",
          description: "Complete payment securely through our platform",
          icon: CreditCard,
        },
        {
          number: 3,
          title: "Get Notification",
          description: "Receive notification when your order is ready",
          icon: Clock,
        },
        {
          number: 4,
          title: "Pickup",
          description: "Come to the restaurant and pickup your order",
          icon: CheckCircle2,
        },
      ],
    },
  ]

  const features = [
    {
      icon: Mic,
      title: "Voice Ordering",
      description: "Simply speak your order - our AI understands and processes it instantly",
      color: "bg-red-100 text-red-600",
      borderColor: "border-red-200",
    },
    {
      icon: MapPin,
      title: "Live Tracking",
      description: "Track your delivery boy's location in real-time on an interactive map",
      color: "bg-blue-100 text-blue-600",
      borderColor: "border-blue-200",
    },
    {
      icon: Clock,
      title: "Real-Time Updates",
      description: "Get instant notifications about your order status",
      color: "bg-yellow-100 text-yellow-600",
      borderColor: "border-yellow-200",
    },
    {
      icon: CreditCard,
      title: "Multiple Payments",
      description: "Pay with Paytm, cards, UPI, or cash on delivery",
      color: "bg-green-100 text-green-600",
      borderColor: "border-green-200",
    },
    {
      icon: Users,
      title: "Group Ordering",
      description: "Order together with friends and split the bill easily",
      color: "bg-purple-100 text-purple-600",
      borderColor: "border-purple-200",
    },
    {
      icon: Star,
      title: "Loyalty Rewards",
      description: "Earn points on every order and redeem for discounts",
      color: "bg-orange-100 text-orange-600",
      borderColor: "border-orange-200",
    },
  ]

  const faq = [
    {
      question: "How do I use voice ordering?",
      answer:
        "Click the microphone button, speak your order clearly, and our AI will process it. You can say items, quantities, and special requests.",
    },
    {
      question: "Can I track my delivery in real-time?",
      answer:
        "Yes! Once your order is out for delivery, you can see your delivery boy's location on the map and contact them directly.",
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept Paytm, credit/debit cards, UPI, and cash on delivery for home deliveries.",
    },
    {
      question: "How do I reorder my favorite items?",
      answer:
        "Go to your order history in the user profile, find the order you want to repeat, and click 'Reorder' to add those items to your cart.",
    },
    {
      question: "Can I modify my order after placing it?",
      answer:
        "You can modify orders that are still being prepared. Contact support immediately if you need to make changes.",
    },
    {
      question: "How do I contact customer support?",
      answer:
        "Visit the Support section in your user profile to access help center, live chat, or call our support team.",
    },
  ]

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm animate-in fade-in" onClick={onClose} />
      )}

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in zoom-in-95">
        <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border-0 bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-200 sticky top-0 bg-white z-30 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-primary">Hey Paytm Guide</CardTitle>
                <p className="text-xs text-gray-500 font-medium">Master all features & ordering methods</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-9 w-9 hover:bg-gray-100 rounded-lg transition-all"
            >
              <X className="w-5 h-5" />
            </Button>
          </CardHeader>

          {/* Content */}
          <div className="overflow-y-auto flex-1 bg-white">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full flex flex-col">
              <TabsList className="grid w-full grid-cols-4 rounded-none border-b border-gray-200 bg-white p-0 sticky top-0 z-20 shadow-none">
                <TabsTrigger
                  value="getting-started"
                  className="rounded-none py-4 px-0 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-white data-[state=active]:text-primary text-gray-600 hover:text-primary transition-all duration-200 font-semibold text-sm"
                >
                  Start
                </TabsTrigger>
                <TabsTrigger
                  value="features"
                  className="rounded-none py-4 px-0 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-white data-[state=active]:text-primary text-gray-600 hover:text-primary transition-all duration-200 font-semibold text-sm"
                >
                  Features
                </TabsTrigger>
                <TabsTrigger
                  value="ordering"
                  className="rounded-none py-4 px-0 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-white data-[state=active]:text-primary text-gray-600 hover:text-primary transition-all duration-200 font-semibold text-sm"
                >
                  Order
                </TabsTrigger>
                <TabsTrigger
                  value="faq"
                  className="rounded-none py-4 px-0 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-white data-[state=active]:text-primary text-gray-600 hover:text-primary transition-all duration-200 font-semibold text-sm"
                >
                  FAQs
                </TabsTrigger>
              </TabsList>

              {/* Getting Started Tab */}
              <TabsContent value="getting-started" className="p-6 space-y-5 flex-1">
                <div className="mb-6">
                  <h3 className="text-3xl font-bold mb-2 text-foreground">Welcome to Hey Paytm!</h3>
                  <p className="text-gray-600 leading-relaxed text-base">
                    Your revolutionary voice-powered dining and delivery platform. Here's how to get started:
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      step: 1,
                      title: "Create Your Account",
                      desc: "Sign up with your email or phone number to get started",
                      icon: CheckCircle2,
                      color: "from-blue-500 to-blue-600",
                    },
                    {
                      step: 2,
                      title: "Choose Your Service",
                      desc: "Select between Dine-In, Home Delivery, or Takeaway",
                      icon: Utensils,
                      color: "from-red-500 to-red-600",
                    },
                    {
                      step: 3,
                      title: "Browse & Order",
                      desc: "Use voice or traditional ordering to select your items",
                      icon: Mic,
                      color: "from-purple-500 to-purple-600",
                    },
                    {
                      step: 4,
                      title: "Track & Enjoy",
                      desc: "Track your order and enjoy your meal",
                      icon: MapPin,
                      color: "from-green-500 to-green-600",
                    },
                  ].map((item) => {
                    const Icon = item.icon
                    return (
                      <Card
                        key={item.step}
                        className="border border-gray-200 hover:shadow-lg transition-all hover:translate-x-2 hover:bg-gray-50 cursor-pointer group overflow-hidden"
                      >
                        <CardContent className="p-5 flex gap-4">
                          <div
                            className={`w-12 h-12 bg-gradient-to-br ${item.color} text-white rounded-xl flex items-center justify-center font-bold flex-shrink-0 shadow-lg group-hover:scale-125 transition-transform duration-300`}
                          >
                            {item.step}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold flex items-center gap-2 text-foreground text-base">
                              <Icon className="w-5 h-5 text-primary" />
                              {item.title}
                            </h4>
                            <p className="text-sm text-gray-600 mt-1.5">{item.desc}</p>
                          </div>
                          <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                <Card className="bg-blue-50 border border-blue-200 mt-6 shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex gap-4">
                      <Lightbulb className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5 animate-pulse" />
                      <div>
                        <p className="font-bold text-sm text-blue-900">Pro Tip</p>
                        <p className="text-sm text-blue-700 mt-2 leading-relaxed">
                          Use voice ordering for faster and more convenient ordering experience! Just click the
                          microphone and speak naturally.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Features Tab */}
              <TabsContent value="features" className="p-6 flex-1">
                <h3 className="text-3xl font-bold mb-8 text-foreground">Amazing Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {features.map((feature, idx) => {
                    const Icon = feature.icon
                    return (
                      <Card
                        key={idx}
                        className="hover:shadow-lg transition-all hover:scale-105 cursor-pointer group border border-gray-200 hover:border-primary/40 bg-white overflow-hidden"
                      >
                        <CardContent className="p-5">
                          <div className="flex gap-4">
                            <div
                              className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${feature.color} group-hover:scale-125 transition-transform duration-300 shadow-md`}
                            >
                              <Icon className="w-7 h-7" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-bold text-base text-foreground group-hover:text-primary transition-colors">
                                {feature.title}
                              </h4>
                              <p className="text-sm text-gray-600 mt-2 leading-relaxed">{feature.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>

              {/* Ordering Guide Tab */}
              <TabsContent value="ordering" className="p-6 space-y-4 flex-1">
                <h3 className="text-3xl font-bold mb-6 text-foreground">How to Order</h3>

                {guides.map((guide) => {
                  const GuideIcon = guide.icon
                  const isExpanded = expandedGuide === guide.id

                  return (
                    <Card
                      key={guide.id}
                      className={`cursor-pointer transition-all border overflow-hidden ${
                        isExpanded
                          ? "border-primary bg-primary/5 shadow-lg"
                          : "border-gray-200 hover:border-primary/40 hover:shadow-md"
                      }`}
                      onClick={() => setExpandedGuide(isExpanded ? null : guide.id)}
                    >
                      <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div
                              className={`w-14 h-14 rounded-xl flex items-center justify-center ${guide.color} group-hover:scale-110 transition-transform shadow-md`}
                            >
                              <GuideIcon className="w-7 h-7" />
                            </div>
                            <h4 className="font-bold text-lg text-foreground">{guide.title}</h4>
                          </div>
                          <ChevronRight
                            className={`w-6 h-6 text-primary transition-transform duration-300 ${isExpanded ? "rotate-90" : ""}`}
                          />
                        </div>

                        {isExpanded && (
                          <div className="mt-6 space-y-4 pl-4 animate-in fade-in slide-in-from-top-2 border-t border-gray-200 pt-6">
                            {guide.steps.map((step, stepIdx) => {
                              const StepIcon = step.icon
                              return (
                                <div key={step.number} className="flex gap-4 group/step">
                                  <div className="flex flex-col items-center">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 text-primary border-2 border-primary/30 group-hover/step:bg-primary group-hover/step:text-white group-hover/step:border-primary transition-all shadow-md">
                                      {step.number}
                                    </div>
                                    {stepIdx < guide.steps.length - 1 && (
                                      <div className="w-0.5 h-12 bg-primary/20 mt-2"></div>
                                    )}
                                  </div>
                                  <div className="flex-1 pb-2">
                                    <div className="flex items-center gap-2 mb-1">
                                      <StepIcon className="w-5 h-5 text-primary" />
                                      <p className="font-bold text-base text-foreground">{step.title}</p>
                                    </div>
                                    <p className="text-sm text-gray-600 ml-7 leading-relaxed">{step.description}</p>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </TabsContent>

              {/* FAQ Tab */}
              <TabsContent value="faq" className="p-6 space-y-3 flex-1">
                <h3 className="text-3xl font-bold mb-6 text-foreground">Frequently Asked Questions</h3>

                {faq.map((item, idx) => (
                  <Card
                    key={idx}
                    className={`hover:shadow-md transition-all cursor-pointer border overflow-hidden ${
                      expandedFaq === idx ? "border-primary bg-primary/5" : "border-gray-200 hover:border-primary/40"
                    }`}
                    onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  >
                    <CardContent className="p-5">
                      <h4 className="font-bold text-base flex items-start gap-3 justify-between text-foreground">
                        <span className="flex items-start gap-3 flex-1">
                          <Play className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          {item.question}
                        </span>
                        <ChevronRight
                          className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${expandedFaq === idx ? "rotate-90" : ""}`}
                        />
                      </h4>
                      {expandedFaq === idx && (
                        <p className="text-sm text-gray-600 ml-8 mt-4 animate-in fade-in border-l-2 border-primary/30 pl-4 leading-relaxed">
                          {item.answer}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}

                <Card className="bg-primary/5 border border-primary/30 mt-8 shadow-sm">
                  <CardContent className="p-5">
                    <p className="text-base font-bold mb-4 text-foreground">Still have questions?</p>
                    <div className="flex gap-3">
                      <Button
                        size="sm"
                        className="flex-1 bg-white hover:bg-primary hover:text-white transition-all border border-primary/30 font-bold shadow-sm"
                      >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Chat Support
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 bg-white hover:bg-primary hover:text-white transition-all border border-primary/30 font-bold shadow-sm"
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Call Us
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 p-5 bg-white flex justify-end gap-3 z-20 shadow-sm">
            <Button
              variant="outline"
              onClick={onClose}
              className="border-gray-300 hover:bg-gray-100 bg-white font-bold"
            >
              Close
            </Button>
            <Button onClick={onClose} className="bg-primary hover:bg-primary/90 text-white font-bold shadow-md">
              Got It!
            </Button>
          </div>
        </Card>
      </div>
    </>
  )
}
