"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { mockFranchises } from "@/lib/franchise-data"
import { useRouter } from 'next/navigation'
import { MapPin, Users, Clock } from 'lucide-react'

export default function DineInPage() {
  const router = useRouter()
  const [selectedFranchise, setSelectedFranchise] = useState<string>("fr-001")
  const [selectedTable, setSelectedTable] = useState<string>("1")

  const franchise = mockFranchises.find((f) => f.id === selectedFranchise)

  if (!franchise) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-semibold mb-2">No Franchise Found</h2>
            <p className="text-muted-foreground">Please select a valid franchise location.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleTableSelect = (tableId: string) => {
    setSelectedTable(tableId)
    router.push(`/table/${tableId}?franchiseId=${selectedFranchise}`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border p-4 md:p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="font-sans font-bold text-lg md:text-xl text-foreground">skillSpoon Restro - Dine In</h1>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Select Restaurant Location</label>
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

      <main className="max-w-6xl mx-auto p-4 md:p-6">
        {/* Restaurant Info Card */}
        <Card className="mb-6 shadow-md">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">{franchise.restaurantInfo.name}</h2>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{franchise.restaurantInfo.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{franchise.openHours}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{franchise.tables} Tables Available</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Rating</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold">{franchise.rating}</span>
                    <span className="text-sm text-muted-foreground">({franchise.reviews} reviews)</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={() => router.push(`/restaurant-info?franchiseId=${selectedFranchise}`)}
                >
                  View Full Info
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tables Grid */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-4">Select Your Table</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {franchise.tablesList.map((table) => (
              <Button
                key={table.id}
                variant={selectedTable === table.tableNumber.toString() ? "default" : "outline"}
                className="h-20 flex flex-col items-center justify-center gap-1"
                onClick={() => handleTableSelect(table.tableNumber.toString())}
                disabled={table.status !== "available" && table.tableNumber !== 1}
              >
                <span className="text-lg font-bold">Table {table.tableNumber}</span>
                <span className="text-xs">
                  {table.tableNumber === 1 && table.status === "occupied"
                    ? "Pre-assigned"
                    : table.status === "available"
                      ? `Seats ${table.capacity}`
                      : table.status}
                </span>
                {table.tableNumber === 1 && table.status === "occupied" && (
                  <Badge variant="secondary" className="text-xs mt-1">
                    Ready for Testing
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </div>

        {/* Info Card */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <h3 className="font-medium text-blue-900 mb-2">How to Order</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Select your table from the grid above</li>
              <li>• Use voice commands or browse the menu</li>
              <li>• Add items to your order</li>
              <li>• Pay through the app when ready</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
