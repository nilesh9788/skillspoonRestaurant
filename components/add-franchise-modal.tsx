"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface AddFranchiseModalProps {
  onAddFranchise: (franchiseData: any) => void
}

export function AddFranchiseModal({ onAddFranchise }: AddFranchiseModalProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    phone: "",
    email: "",
    managerName: "",
    managerEmail: "",
    tables: "12",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      // Validation
      if (!formData.name || !formData.address || !formData.city || !formData.managerName) {
        setError("Please fill in all required fields")
        setLoading(false)
        return
      }

      // Create new franchise object
      const newFranchise = {
        id: `fr-${Date.now()}`,
        name: formData.name,
        address: formData.address,
        phone: formData.phone,
        email: formData.email,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        managerId: `mgr-${Date.now()}`,
        managerName: formData.managerName,
        managerEmail: formData.managerEmail,
        status: "pending" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
        tables: Number.parseInt(formData.tables),
        cuisineType: "Indian",
        rating: 0,
        reviews: 0,
        openHours: "11:00 AM - 11:00 PM",
        deliveryEnabled: true,
        takeawayEnabled: true,
        dineInEnabled: true,
        menuItems: [],
        restaurantInfo: {
          name: formData.name,
          description: "New franchise location",
          address: formData.address,
          phone: formData.phone,
          email: formData.email,
          website: "",
          hours: {
            monday: "11:00 AM - 11:00 PM",
            tuesday: "11:00 AM - 11:00 PM",
            wednesday: "11:00 AM - 11:00 PM",
            thursday: "11:00 AM - 11:00 PM",
            friday: "11:00 AM - 12:00 AM",
            saturday: "11:00 AM - 12:00 AM",
            sunday: "11:00 AM - 11:00 PM",
          },
          amenities: [
            { name: "Free WiFi", icon: "wifi" },
            { name: "Parking Available", icon: "car" },
            { name: "Card Payments", icon: "credit-card" },
          ],
          specialties: ["Authentic Biryani", "Tandoor Specialties", "Fresh Naan Bread"],
          photos: [],
          cuisineTypes: ["Indian"],
          priceRange: "₹₹",
        },
        tablesList: Array.from({ length: Number.parseInt(formData.tables) }, (_, i) => ({
          id: i + 1,
          tableNumber: i + 1,
          capacity: i < 4 ? 2 : i < 8 ? 4 : 6,
          status: "available" as const,
        })),
      }

      onAddFranchise(newFranchise)
      setFormData({
        name: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        phone: "",
        email: "",
        managerName: "",
        managerEmail: "",
        tables: "12",
      })
      setOpen(false)
    } catch (err) {
      setError("Failed to add franchise. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4" />
          Add New Franchise
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Franchise Location</DialogTitle>
          <DialogDescription>Fill in the details to add a new franchise to your network</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Franchise Name *</Label>
              <Input
                id="name"
                name="name"
                placeholder="e.g., Spice Garden - Downtown"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="managerName">Manager Name *</Label>
              <Input
                id="managerName"
                name="managerName"
                placeholder="e.g., Rajesh Kumar"
                value={formData.managerName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="address">Address *</Label>
              <Input
                id="address"
                name="address"
                placeholder="e.g., 123 Food Street, Sector 18"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                name="city"
                placeholder="e.g., Noida"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input id="state" name="state" placeholder="e.g., UP" value={formData.state} onChange={handleChange} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="zipCode">Zip Code</Label>
              <Input
                id="zipCode"
                name="zipCode"
                placeholder="e.g., 201301"
                value={formData.zipCode}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                name="phone"
                placeholder="e.g., +91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="e.g., franchise@spicegarden.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="managerEmail">Manager Email</Label>
              <Input
                id="managerEmail"
                name="managerEmail"
                type="email"
                placeholder="e.g., manager@spicegarden.com"
                value={formData.managerEmail}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tables">Number of Tables</Label>
              <Input
                id="tables"
                name="tables"
                type="number"
                min="1"
                max="100"
                placeholder="e.g., 12"
                value={formData.tables}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Franchise"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
