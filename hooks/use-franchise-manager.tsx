"use client"

import { useState, useCallback } from "react"
import { mockFranchises, mockFranchiseAnalytics, type Franchise, type FranchiseAnalytics } from "@/lib/franchise-data"

export function useFranchiseManager() {
  const [franchises, setFranchises] = useState<Franchise[]>(mockFranchises)
  const [analytics, setAnalytics] = useState<FranchiseAnalytics[]>(mockFranchiseAnalytics)

  const getFranchiseById = useCallback(
    (id: string) => {
      return franchises.find((f) => f.id === id)
    },
    [franchises],
  )

  const getAllFranchises = useCallback(() => {
    return franchises
  }, [franchises])

  const getFranchiseAnalytics = useCallback(
    (franchiseId: string) => {
      return analytics.find((a) => a.franchiseId === franchiseId)
    },
    [analytics],
  )

  const getTotalAnalytics = useCallback(() => {
    return {
      totalRevenue: analytics.reduce((sum, a) => sum + a.totalRevenue, 0),
      totalOrders: analytics.reduce((sum, a) => sum + a.totalOrders, 0),
      activeOrders: analytics.reduce((sum, a) => sum + a.activeOrders, 0),
      completedOrders: analytics.reduce((sum, a) => sum + a.completedOrders, 0),
      averageOrderValue: analytics.reduce((sum, a) => sum + a.averageOrderValue, 0) / (analytics.length || 1),
      franchiseCount: franchises.length,
      activeFranchises: franchises.filter((f) => f.status === "active").length,
    }
  }, [analytics, franchises])

  const updateFranchiseStatus = useCallback((franchiseId: string, status: "active" | "inactive" | "pending") => {
    setFranchises((prev) => prev.map((f) => (f.id === franchiseId ? { ...f, status, updatedAt: new Date() } : f)))
  }, [])

  const addFranchise = useCallback((franchise: Franchise) => {
    setFranchises((prev) => [...prev, franchise])
  }, [])

  const updateFranchise = useCallback((franchiseId: string, updates: Partial<Franchise>) => {
    setFranchises((prev) => prev.map((f) => (f.id === franchiseId ? { ...f, ...updates, updatedAt: new Date() } : f)))
  }, [])

  return {
    franchises,
    analytics,
    getFranchiseById,
    getAllFranchises,
    getFranchiseAnalytics,
    getTotalAnalytics,
    updateFranchiseStatus,
    addFranchise,
    updateFranchise,
  }
}
