"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, ChevronRight } from "lucide-react"
import type { Franchise } from "@/lib/franchise-data"

interface FranchiseOverviewCardProps {
  franchise: Franchise
  analytics?: {
    totalRevenue: number
    totalOrders: number
    activeOrders: number
  }
  onSelect?: (franchiseId: string) => void
}

export function FranchiseOverviewCard({ franchise, analytics, onSelect }: FranchiseOverviewCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-foreground">{franchise.name}</h3>
            <p className="text-sm text-muted-foreground">{franchise.cuisineType} Cuisine</p>
          </div>
          <Badge variant={franchise.status === "active" ? "default" : "secondary"} className="ml-2">
            {franchise.status}
          </Badge>
        </div>

        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{franchise.address}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span>{franchise.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="w-4 h-4" />
            <span>{franchise.email}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-muted rounded-lg">
          <div className="text-center">
            <div className="text-sm font-bold text-foreground">{franchise.tables}</div>
            <div className="text-xs text-muted-foreground">Tables</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-foreground flex items-center justify-center gap-1">
              <span>{franchise.rating}</span>
              <span className="text-yellow-500">★</span>
            </div>
            <div className="text-xs text-muted-foreground">{franchise.reviews} reviews</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-foreground">{franchise.openHours.split(" ")[0]}</div>
            <div className="text-xs text-muted-foreground">Hours</div>
          </div>
        </div>

        {analytics && (
          <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-primary/5 rounded-lg">
            <div className="text-center">
              <div className="text-sm font-bold text-primary">₹{analytics.totalRevenue.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Revenue</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-foreground">{analytics.totalOrders}</div>
              <div className="text-xs text-muted-foreground">Orders</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-green-600">{analytics.activeOrders}</div>
              <div className="text-xs text-muted-foreground">Active</div>
            </div>
          </div>
        )}

        <Button className="w-full" onClick={() => onSelect?.(franchise.id)}>
          View Details
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}
