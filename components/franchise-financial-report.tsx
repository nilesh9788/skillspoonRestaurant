"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp } from "lucide-react"

interface FinancialReportProps {
  franchiseId: string
  totalRevenue: number
  totalOrders: number
  averageOrderValue: number
}

export function FranchiseFinancialReport({
  franchiseId,
  totalRevenue,
  totalOrders,
  averageOrderValue,
}: FinancialReportProps) {
  const monthlyGrowth = 12.5
  const costPercentage = 35

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Monthly Revenue
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-2xl font-bold">₹{(totalRevenue / 1000).toFixed(1)}K</div>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span>+{monthlyGrowth}% from last month</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Operating Costs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-2xl font-bold">₹{((totalRevenue * costPercentage) / 100 / 1000).toFixed(1)}K</div>
            <div className="text-sm text-muted-foreground">{costPercentage}% of revenue</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-2xl font-bold">
              ₹{((totalRevenue * (100 - costPercentage)) / 100 / 1000).toFixed(1)}K
            </div>
            <div className="text-sm text-muted-foreground">Profit margin: {100 - costPercentage}%</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Average Order Value</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-2xl font-bold">₹{averageOrderValue.toFixed(0)}</div>
            <div className="text-sm text-muted-foreground">From {totalOrders} orders</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
