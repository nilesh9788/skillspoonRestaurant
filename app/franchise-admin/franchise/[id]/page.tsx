"use client"

import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useFranchiseManager } from "@/hooks/use-franchise-manager"
import { ArrowLeft, MapPin, Phone, Mail, Clock, Users, TrendingUp, DollarSign } from "lucide-react"

export default function FranchiseDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { getFranchiseById, getFranchiseAnalytics } = useFranchiseManager()

  const franchiseId = params.id as string
  const franchise = getFranchiseById(franchiseId)
  const analytics = getFranchiseAnalytics(franchiseId)

  if (!franchise) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground mb-4">Franchise not found</p>
            <Button onClick={() => router.back()}>Go Back</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border p-4 lg:p-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-foreground">{franchise.name}</h1>
            <p className="text-sm text-muted-foreground">{franchise.cuisineType} Cuisine</p>
          </div>
          <Badge variant={franchise.status === "active" ? "default" : "secondary"}>{franchise.status}</Badge>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-3xl font-bold text-primary">₹{analytics?.totalRevenue.toLocaleString()}</p>
                </div>
                <DollarSign className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Orders</p>
                  <p className="text-3xl font-bold text-foreground">{analytics?.totalOrders}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Orders</p>
                  <p className="text-3xl font-bold text-orange-600">{analytics?.activeOrders}</p>
                </div>
                <Users className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Location Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium">{franchise.address}</p>
                  <p className="text-sm text-muted-foreground">
                    {franchise.city}, {franchise.state} {franchise.zipCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{franchise.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{franchise.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Operating Hours</p>
                  <p className="font-medium">{franchise.openHours}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Manager Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Manager Name</p>
                <p className="font-medium text-lg">{franchise.managerName}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{franchise.managerEmail}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{franchise.phone}</p>
              </div>

              <Button className="w-full mt-4">Contact Manager</Button>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Facility Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-muted rounded-lg text-center">
                <p className="text-2xl font-bold text-foreground">{franchise.tables}</p>
                <p className="text-sm text-muted-foreground">Tables</p>
              </div>
              <div className="p-4 bg-muted rounded-lg text-center">
                <p className="text-2xl font-bold text-yellow-500">{franchise.rating}★</p>
                <p className="text-sm text-muted-foreground">{franchise.reviews} reviews</p>
              </div>
              <div className="p-4 bg-muted rounded-lg text-center">
                <p className="text-2xl font-bold text-green-600">{franchise.dineInEnabled ? "Yes" : "No"}</p>
                <p className="text-sm text-muted-foreground">Dine-In</p>
              </div>
              <div className="p-4 bg-muted rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-600">{franchise.deliveryEnabled ? "Yes" : "No"}</p>
                <p className="text-sm text-muted-foreground">Delivery</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 flex gap-3">
          <Button onClick={() => router.push(`/dashboard?franchise=${franchiseId}`)}>
            Access Restaurant Dashboard
          </Button>
          <Button variant="outline" onClick={() => router.back()}>
            Back to Admin
          </Button>
        </div>
      </main>
    </div>
  )
}
