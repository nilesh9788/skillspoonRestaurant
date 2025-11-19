"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Plus, Trash2, Edit2 } from "lucide-react"

interface StaffMember {
  id: string
  name: string
  role: string
  franchiseId: string
  email: string
  phone: string
  joinDate: Date
  status: "active" | "inactive"
}

interface FranchiseStaffManagementProps {
  franchiseId: string
  franchiseName: string
}

export function FranchiseStaffManagement({ franchiseId, franchiseName }: FranchiseStaffManagementProps) {
  // Mock staff data
  const staffMembers: StaffMember[] = [
    {
      id: "staff-001",
      name: "Rajesh Kumar",
      role: "Manager",
      franchiseId,
      email: "rajesh@spicegarden.com",
      phone: "+91 98765 43210",
      joinDate: new Date("2024-01-15"),
      status: "active",
    },
    {
      id: "staff-002",
      name: "Priya Singh",
      role: "Chef",
      franchiseId,
      email: "priya@spicegarden.com",
      phone: "+91 87654 32109",
      joinDate: new Date("2024-02-20"),
      status: "active",
    },
    {
      id: "staff-003",
      name: "Amit Patel",
      role: "Waiter",
      franchiseId,
      email: "amit@spicegarden.com",
      phone: "+91 76543 21098",
      joinDate: new Date("2024-03-10"),
      status: "active",
    },
  ]

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          <CardTitle>Staff Management</CardTitle>
        </div>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          Add Staff
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {staffMembers.map((staff) => (
            <div key={staff.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
              <div className="flex-1">
                <div className="font-medium">{staff.name}</div>
                <div className="text-sm text-muted-foreground">{staff.role}</div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={staff.status === "active" ? "default" : "secondary"}>{staff.status}</Badge>
                <Button variant="ghost" size="sm">
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
