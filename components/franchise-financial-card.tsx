"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown } from "lucide-react"

interface FranchiseFinancialCardProps {
  franchiseName: string
  revenue: number
  previousRevenue: number
  orders: number
  previousOrders: number
  averageOrderValue: number
  profitMargin: number
}

export function FranchiseFinancialCard({
  franchiseName,
  revenue,
  previousRevenue,
  orders,
  previousOrders,
  averageOrderValue,
  profitMargin,
}: FranchiseFinancialCardProps) {
  const revenueGrowth = ((revenue - previousRevenue) / previousRevenue) * 100
  const orderGrowth = ((orders - previousOrders) / previousOrders) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{franchiseName}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Revenue</p>
            <p className="text-lg font-bold">₹{(revenue / 1000).toFixed(1)}K</p>
            <div className="flex items-center gap-1 mt-1">
              {revenueGrowth >= 0 ? (
                <TrendingUp className="w-3 h-3 text-green-600" />
              ) : (
                <TrendingDown className="w-3 h-3 text-red-600" />
              )}
              <span className={`text-xs ${revenueGrowth >= 0 ? "text-green-600" : "text-red-600"}`}>
                {revenueGrowth >= 0 ? "+" : ""}
                {revenueGrowth.toFixed(1)}%
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Orders</p>
            <p className="text-lg font-bold">{orders}</p>
            <div className="flex items-center gap-1 mt-1">
              {orderGrowth >= 0 ? (
                <TrendingUp className="w-3 h-3 text-green-600" />
              ) : (
                <TrendingDown className="w-3 h-3 text-red-600" />
              )}
              <span className={`text-xs ${orderGrowth >= 0 ? "text-green-600" : "text-red-600"}`}>
                {orderGrowth >= 0 ? "+" : ""}
                {orderGrowth.toFixed(1)}%
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Avg Order Value</p>
            <p className="text-lg font-bold">₹{averageOrderValue.toFixed(0)}</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Profit Margin</p>
            <Badge variant="outline" className="mt-1">
              {profitMargin}%
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
