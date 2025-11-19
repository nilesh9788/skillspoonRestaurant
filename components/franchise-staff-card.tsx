"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Plus } from "lucide-react"

interface StaffMember {
  id: string
  name: string
  role: string
  status: "active" | "inactive"
}

interface FranchiseStaffCardProps {
  franchiseName: string
  staffCount: number
  staff: StaffMember[]
}

export function FranchiseStaffCard({ franchiseName, staffCount, staff }: FranchiseStaffCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Staff Management
          </CardTitle>
          <Badge variant="secondary">{staffCount}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {staff.map((member) => (
            <div key={member.id} className="flex items-center justify-between p-2 bg-muted rounded-lg">
              <div>
                <p className="text-sm font-medium">{member.name}</p>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
              <Badge variant={member.status === "active" ? "default" : "secondary"}>{member.status}</Badge>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full gap-2 bg-transparent">
          <Plus className="w-4 h-4" />
          Add Staff Member
        </Button>
      </CardContent>
    </Card>
  )
}
