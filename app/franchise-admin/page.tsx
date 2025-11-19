"use client"

import { useState, useEffect } from "react"
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { FranchiseOverviewCard } from "@/components/franchise-overview-card"
import { AddFranchiseModal } from "@/components/add-franchise-modal"
import { FranchiseStaffManagement } from "@/components/franchise-staff-management"
import { FranchiseFinancialReport } from "@/components/franchise-financial-report"
import { FranchisePerformanceChart } from "@/components/franchise-performance-chart"
import { useFranchiseManager } from "@/hooks/use-franchise-manager"
import { Store, TrendingUp, Users, DollarSign, Activity, LogOut, Settings, BarChart3, MapPin, Phone, Mail } from 'lucide-react'
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarRail,
} from "@/components/ui/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"

export default function FranchiseAdminDashboard() {
  const router = useRouter()
  const { franchises, analytics, getTotalAnalytics, getFranchiseAnalytics, addFranchise } = useFranchiseManager()
  const [selectedFranchise, setSelectedFranchise] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("franchiseAdminAuth")
    if (!isAuthenticated) {
      router.push("/admin/franchise-login")
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("franchiseAdminAuth")
    router.push("/admin/franchise-login")
  }

  const handleAddFranchise = (newFranchise: any) => {
    addFranchise(newFranchise)
    alert(`Franchise "${newFranchise.name}" has been added successfully! Status: Pending Approval`)
  }

  const totalAnalytics = getTotalAnalytics()

  const performanceData = franchises.map((franchise) => {
    const franchiseAnalytics = getFranchiseAnalytics(franchise.id)
    return {
      name: franchise.name.split(" - ")[1] || franchise.name,
      revenue: franchiseAnalytics?.totalRevenue || 0,
      orders: franchiseAnalytics?.totalOrders || 0,
      rating: franchise.rating,
    }
  })

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background flex">
        <Sidebar collapsible="icon" variant="inset" className="border-r">
          <SidebarHeader>
            <div className="px-2 py-1 flex items-center justify-start gap-2">
              <div className="text-sm">
                <div className="font-semibold">skillSpoon Restro</div>
                <div className="text-xs text-muted-foreground">Franchise Admin</div>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {[
                { key: "overview", label: "Overview", icon: Activity },
                { key: "franchises", label: "All Franchises", icon: Store },
                { key: "analytics", label: "Analytics", icon: BarChart3 },
                { key: "performance", label: "Performance", icon: TrendingUp },
                { key: "managers", label: "Managers", icon: Users },
                { key: "settings", label: "Settings", icon: Settings },
              ].map((item) => (
                <SidebarMenuItem key={item.key}>
                  <SidebarMenuButton
                    isActive={activeTab === item.key}
                    onClick={() => setActiveTab(item.key)}
                    title={item.label}
                    className="justify-start gap-3 data-[active=true]:border-l-2 data-[active=true]:border-primary data-[active=true]:bg-primary/10"
                  >
                    <item.icon className="w-4 h-4" aria-hidden="true" />
                    <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={handleLogout}
                  title="Logout"
                  className="justify-start gap-3 hover:bg-destructive/10"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span className="group-data-[collapsible=icon]:hidden">Logout</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarRail />
        <SidebarInset>
          <header className="bg-card border-b border-border p-4 lg:p-6">
            <div className="max-w-[1920px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <SidebarTrigger />
                <div>
                  <h1 className="font-sans font-bold text-lg lg:text-xl xl:text-2xl text-foreground text-balance">
                    Franchise Admin Dashboard
                  </h1>
                  <p className="text-xs lg:text-sm text-muted-foreground">Multi-Location Management</p>
                </div>
              </div>
              <div className="flex items-center gap-3 lg:gap-4">
                <ThemeToggle />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="rounded-full bg-transparent text-sm lg:text-base"
                >
                  <LogOut className="w-4 h-4 lg:w-5 lg:h-5 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </header>

          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6 lg:py-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6 lg:space-y-8">
              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Dashboard Overview</h2>
                    <p className="text-muted-foreground">Monitor all franchises at a glance</p>
                  </div>
                  <AddFranchiseModal onAddFranchise={handleAddFranchise} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Franchises</p>
                          <p className="text-3xl font-bold text-foreground">{totalAnalytics.franchiseCount}</p>
                        </div>
                        <Store className="w-8 h-8 text-primary" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Active</p>
                          <p className="text-3xl font-bold text-green-600">{totalAnalytics.activeFranchises}</p>
                        </div>
                        <Activity className="w-8 h-8 text-green-600" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Revenue</p>
                          <p className="text-3xl font-bold text-primary">
                            ₹{(totalAnalytics.totalRevenue / 100000).toFixed(1)}L
                          </p>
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
                          <p className="text-3xl font-bold text-foreground">{totalAnalytics.totalOrders}</p>
                        </div>
                        <Activity className="w-8 h-8 text-foreground" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Active Orders</p>
                          <p className="text-3xl font-bold text-orange-600">{totalAnalytics.activeOrders}</p>
                        </div>
                        <TrendingUp className="w-8 h-8 text-orange-600" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Franchise Performance</h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {franchises.map((franchise) => {
                      const franchiseAnalytics = getFranchiseAnalytics(franchise.id)
                      return (
                        <FranchiseOverviewCard
                          key={franchise.id}
                          franchise={franchise}
                          analytics={
                            franchiseAnalytics
                              ? {
                                  totalRevenue: franchiseAnalytics.totalRevenue,
                                  totalOrders: franchiseAnalytics.totalOrders,
                                  activeOrders: franchiseAnalytics.activeOrders,
                                }
                              : undefined
                          }
                          onSelect={() => {
                            setSelectedFranchise(franchise.id)
                            setActiveTab("franchises")
                          }}
                        />
                      )
                    })}
                  </div>
                </div>
              </TabsContent>

              {/* Franchises Tab */}
              <TabsContent value="franchises" className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">All Franchises</h2>
                    <p className="text-muted-foreground">Manage and monitor all franchise locations</p>
                  </div>
                  <AddFranchiseModal onAddFranchise={handleAddFranchise} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {franchises.map((franchise) => {
                    const franchiseAnalytics = getFranchiseAnalytics(franchise.id)
                    return (
                      <FranchiseOverviewCard
                        key={franchise.id}
                        franchise={franchise}
                        analytics={
                          franchiseAnalytics
                            ? {
                                totalRevenue: franchiseAnalytics.totalRevenue,
                                totalOrders: franchiseAnalytics.totalOrders,
                                activeOrders: franchiseAnalytics.activeOrders,
                              }
                            : undefined
                        }
                        onSelect={() => router.push(`/franchise-admin/franchise/${franchise.id}`)}
                      />
                    )
                  })}
                </div>
              </TabsContent>

              {/* Performance Tab */}
              <TabsContent value="performance" className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Performance Analytics</h2>
                  <p className="text-muted-foreground">Detailed performance metrics and comparisons</p>
                </div>

                <FranchisePerformanceChart data={performanceData} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {franchises.map((franchise) => {
                    const franchiseAnalytics = getFranchiseAnalytics(franchise.id)
                    return (
                      <div key={franchise.id} className="space-y-4">
                        <h3 className="text-lg font-bold">{franchise.name}</h3>
                        {franchiseAnalytics && (
                          <FranchiseFinancialReport
                            franchiseId={franchise.id}
                            totalRevenue={franchiseAnalytics.totalRevenue}
                            totalOrders={franchiseAnalytics.totalOrders}
                            averageOrderValue={franchiseAnalytics.averageOrderValue}
                          />
                        )}
                      </div>
                    )
                  })}
                </div>
              </TabsContent>

              {/* Analytics Tab */}
              <TabsContent value="analytics" className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Network Analytics</h2>
                  <p className="text-muted-foreground">Comprehensive performance metrics across all franchises</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5" />
                        Revenue Distribution
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {franchises.map((franchise) => {
                          const franchiseAnalytics = getFranchiseAnalytics(franchise.id)
                          const percentage = franchiseAnalytics
                            ? ((franchiseAnalytics.totalRevenue / totalAnalytics.totalRevenue) * 100).toFixed(1)
                            : 0
                          return (
                            <div key={franchise.id}>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm font-medium">{franchise.name}</span>
                                <span className="text-sm text-muted-foreground">{percentage}%</span>
                              </div>
                              <div className="w-full bg-muted rounded-full h-2">
                                <div className="bg-primary h-2 rounded-full" style={{ width: `${percentage}%` }} />
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="w-5 h-5" />
                        Order Distribution
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {franchises.map((franchise) => {
                          const franchiseAnalytics = getFranchiseAnalytics(franchise.id)
                          const percentage = franchiseAnalytics
                            ? ((franchiseAnalytics.totalOrders / totalAnalytics.totalOrders) * 100).toFixed(1)
                            : 0
                          return (
                            <div key={franchise.id}>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm font-medium">{franchise.name}</span>
                                <span className="text-sm text-muted-foreground">{percentage}%</span>
                              </div>
                              <div className="w-full bg-muted rounded-full h-2">
                                <div className="bg-green-600 h-2 rounded-full" style={{ width: `${percentage}%` }} />
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Franchise Performance Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 px-4 font-semibold">Franchise</th>
                            <th className="text-right py-2 px-4 font-semibold">Revenue</th>
                            <th className="text-right py-2 px-4 font-semibold">Orders</th>
                            <th className="text-right py-2 px-4 font-semibold">Avg Order</th>
                            <th className="text-right py-2 px-4 font-semibold">Active</th>
                            <th className="text-right py-2 px-4 font-semibold">Completed</th>
                          </tr>
                        </thead>
                        <tbody>
                          {franchises.map((franchise) => {
                            const franchiseAnalytics = getFranchiseAnalytics(franchise.id)
                            return (
                              <tr key={franchise.id} className="border-b hover:bg-muted/50">
                                <td className="py-3 px-4 font-medium">{franchise.name}</td>
                                <td className="text-right py-3 px-4">
                                  ₹{franchiseAnalytics?.totalRevenue.toLocaleString() || 0}
                                </td>
                                <td className="text-right py-3 px-4">{franchiseAnalytics?.totalOrders || 0}</td>
                                <td className="text-right py-3 px-4">
                                  ₹{franchiseAnalytics?.averageOrderValue.toFixed(0) || 0}
                                </td>
                                <td className="text-right py-3 px-4 text-orange-600 font-semibold">
                                  {franchiseAnalytics?.activeOrders || 0}
                                </td>
                                <td className="text-right py-3 px-4 text-green-600 font-semibold">
                                  {franchiseAnalytics?.completedOrders || 0}
                                </td>
                              </tr>
                            )
                          })}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Managers Tab */}
              <TabsContent value="managers" className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Franchise Managers</h2>
                  <p className="text-muted-foreground">Manage franchise location managers</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {franchises.map((franchise) => (
                    <Card key={franchise.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-bold text-foreground">{franchise.managerName}</h3>
                            <p className="text-sm text-muted-foreground">{franchise.name}</p>
                          </div>
                          <Badge variant="default">Manager</Badge>
                        </div>

                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{franchise.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{franchise.managerEmail}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{franchise.city}</span>
                          </div>
                        </div>

                        <Button variant="outline" className="w-full mt-4 bg-transparent">
                          Contact Manager
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="mt-8">
                  <h3 className="text-xl font-bold text-foreground mb-4">Staff Management</h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {franchises.slice(0, 2).map((franchise) => (
                      <FranchiseStaffManagement key={franchise.id} franchiseId={franchise.id} franchiseName={franchise.name} />
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings" className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Settings</h2>
                  <p className="text-muted-foreground">Manage franchise network settings</p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Network Configuration</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-muted rounded-lg">
                      <h4 className="font-semibold mb-2">Franchise Network Status</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        All franchises are operational and synced with the central system.
                      </p>
                      <Badge variant="default" className="bg-green-600">
                        All Systems Operational
                      </Badge>
                    </div>

                    <div className="p-4 bg-muted rounded-lg">
                      <h4 className="font-semibold mb-2">Last Sync</h4>
                      <p className="text-sm text-muted-foreground">{new Date().toLocaleString()}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
