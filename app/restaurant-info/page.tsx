"use client"

import type React from "react"

import { useState } from "react"
import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Clock, Star, Wifi, Car, CreditCard, Users, Calendar, Menu, Camera, Share, Heart, Navigation } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { mockFranchises } from "@/lib/franchise-data"
import { RestaurantReviewsSection } from "@/components/restaurant-reviews-section"

export default function RestaurantInfoPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const franchiseId = searchParams.get("franchiseId") || "fr-001"
  const [isFavorite, setIsFavorite] = useState(false)
  const [selectedFranchise, setSelectedFranchise] = useState(franchiseId)

  const franchise = mockFranchises.find((f) => f.id === selectedFranchise)

  if (!franchise) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-semibold mb-2">Franchise Not Found</h2>
          </CardContent>
        </Card>
      </div>
    )
  }

  const restaurantData = franchise.restaurantInfo
  const amenityIcons: Record<string, React.ReactNode> = {
    wifi: <Wifi className="w-4 h-4" />,
    car: <Car className="w-4 h-4" />,
    "credit-card": <CreditCard className="w-4 h-4" />,
    users: <Users className="w-4 h-4" />,
  }

  const getCurrentStatus = () => {
    const now = new Date()
    const currentHour = now.getHours()
    if (currentHour >= 11 && currentHour < 23) {
      return { isOpen: true, status: "Open Now", nextChange: "Closes at 11:00 PM" }
    } else {
      return { isOpen: false, status: "Closed", nextChange: "Opens at 11:00 AM" }
    }
  }

  const status = getCurrentStatus()

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border p-4 md:p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 md:gap-3">
              {/* Removed logo div */}
              <h1 className="font-sans font-bold text-lg md:text-xl text-foreground">skillSpoon Restro</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsFavorite(!isFavorite)}
                className="hover:bg-primary/10"
              >
                <Heart className={`w-4 h-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                <Share className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Select Location</label>
            <Select value={selectedFranchise} onValueChange={setSelectedFranchise}>
              <SelectTrigger className="w-full md:w-96">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {mockFranchises.map((f) => (
                  <SelectItem key={f.id} value={f.id}>
                    {f.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        <div className="relative h-64 md:h-80 lg:h-96 bg-muted overflow-hidden">
          <img src="/indian-restaurant-interior.webp" alt="Restaurant Interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent" />
          <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6">
            <div className="flex items-center gap-2 mb-2">
              <Badge
                variant={status.isOpen ? "default" : "destructive"}
                className="shadow-lg backdrop-blur-sm text-sm md:text-base"
              >
                {status.status}
              </Badge>
              <span className="text-white text-sm md:text-base font-medium drop-shadow-md">{status.nextChange}</span>
            </div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="absolute top-4 md:top-6 right-4 md:right-6 backdrop-blur-sm bg-white/90 hover:bg-white shadow-lg"
          >
            <Camera className="w-4 h-4 mr-2" />
            View Photos
          </Button>
        </div>

        <div className="p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8">
          <div className="relative">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2 md:mb-3">
              {restaurantData.name}
            </h1>
            <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 md:w-6 md:h-6 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-base md:text-lg">{franchise.rating}</span>
                <span className="text-sm md:text-base text-muted-foreground">({franchise.reviews} reviews)</span>
              </div>
              <span className="text-muted-foreground hidden sm:inline">•</span>
              <span className="text-sm md:text-base text-muted-foreground">{restaurantData.priceRange}</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {restaurantData.cuisineTypes.map((cuisine) => (
                <Badge
                  key={cuisine}
                  variant="secondary"
                  className="bg-primary/10 text-primary border-primary/20 text-sm md:text-base"
                >
                  {cuisine}
                </Badge>
              ))}
            </div>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{restaurantData.description}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
            <Button
              className="h-12 md:h-14 text-base md:text-lg font-medium shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-primary to-primary/90"
              onClick={() => router.push(`/restaurant-info/menu?franchiseId=${selectedFranchise}`)}
            >
              <Menu className="w-4 h-4 md:w-5 md:h-5 mr-2" />
              View Menu
            </Button>
            <Button
              variant="outline"
              className="h-12 md:h-14 text-base md:text-lg bg-transparent hover:bg-primary/5 border-primary/20 shadow-md"
              onClick={() => router.push(`/restaurant-info/reservations?franchiseId=${selectedFranchise}`)}
            >
              <Calendar className="w-4 h-4 md:w-5 md:h-5 mr-2" />
              Reserve Table
            </Button>
            <Button
              variant="outline"
              className="h-12 md:h-14 text-base md:text-lg bg-transparent hover:bg-green-50 border-green-200 shadow-md"
            >
              <Navigation className="w-4 h-4 md:w-5 md:h-5 mr-2" />
              Get Directions
            </Button>
          </div>

          <Tabs defaultValue="info" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-muted/50 h-11 md:h-12">
              <TabsTrigger value="info" className="text-sm md:text-base">
                Info
              </TabsTrigger>
              <TabsTrigger value="hours" className="text-sm md:text-base">
                Hours
              </TabsTrigger>
              <TabsTrigger value="photos" className="text-sm md:text-base">
                Photos
              </TabsTrigger>
              <TabsTrigger value="reviews" className="text-sm md:text-base">
                Reviews
              </TabsTrigger>
            </TabsList>

            <TabsContent value="info" className="space-y-6 md:space-y-8">
              <Card className="shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Phone className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                    </div>
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3 p-3 md:p-4 rounded-lg bg-muted/30">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium text-sm md:text-base">Address</p>
                      <p className="text-sm md:text-base text-muted-foreground">{restaurantData.address}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 md:p-4 rounded-lg bg-muted/30">
                    <Phone className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm md:text-base">Phone</p>
                      <p className="text-sm md:text-base text-muted-foreground">{restaurantData.phone}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Wifi className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                    </div>
                    Amenities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {restaurantData.amenities.map((amenity, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 p-3 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors"
                      >
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          {amenityIcons[amenity.icon]}
                        </div>
                        <span className="text-sm md:text-base">{amenity.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-amber-100 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 md:w-5 md:h-5 text-amber-600" />
                    </div>
                    Our Specialties
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
                    {restaurantData.specialties.map((specialty) => (
                      <Badge
                        key={specialty}
                        variant="outline"
                        className="justify-start hover:bg-primary/5 transition-colors text-sm md:text-base px-3 py-2"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="hours">
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Clock className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                    </div>
                    Opening Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(restaurantData.hours).map(([day, hours]) => (
                      <div
                        key={day}
                        className="flex justify-between items-center p-3 rounded-lg hover:bg-muted/30 transition-colors"
                      >
                        <span className="font-medium capitalize text-sm md:text-base">{day}</span>
                        <span className="text-sm md:text-base text-muted-foreground">{hours}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="photos">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {restaurantData.photos.map((photo, index) => (
                  <div
                    key={index}
                    className="aspect-video bg-muted rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow group"
                  >
                    <img
                      src={photo || "/placeholder.svg"}
                      alt={`Restaurant photo ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews">
              <RestaurantReviewsSection
                restaurantName={restaurantData.name}
                averageRating={franchise.rating}
                totalReviews={franchise.reviews}
                ratingDistribution={{
                  5: Math.floor(franchise.reviews * 0.45),
                  4: Math.floor(franchise.reviews * 0.35),
                  3: Math.floor(franchise.reviews * 0.12),
                  2: Math.floor(franchise.reviews * 0.05),
                  1: Math.floor(franchise.reviews * 0.03),
                }}
              />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
