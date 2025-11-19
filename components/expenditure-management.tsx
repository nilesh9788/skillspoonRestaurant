"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import {
  Users,
  ShoppingCart,
  Home,
  Zap,
  Droplet,
  Trash2,
  Plus,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Trash,
} from "lucide-react"

interface Expense {
  id: number
  category: "salary" | "grocery" | "rent" | "electricity" | "water" | "cleaning" | "maintenance" | "other"
  description: string
  amount: number
  date: string
  status: "paid" | "pending"
  notes?: string
}

interface ExpenseCategory {
  name: string
  icon: React.ReactNode
  color: string
  budget: number
  spent: number
}

export function ExpenditureManagement() {
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: 1,
      category: "salary",
      description: "Staff Salary - November",
      amount: 85000,
      date: "2025-11-01",
      status: "paid",
      notes: "5 staff members",
    },
    {
      id: 2,
      category: "grocery",
      description: "Vegetables & Spices",
      amount: 12500,
      date: "2025-11-02",
      status: "paid",
      notes: "Weekly grocery purchase",
    },
    {
      id: 3,
      category: "rent",
      description: "Monthly Rent",
      amount: 50000,
      date: "2025-11-01",
      status: "paid",
      notes: "Sector 18, Noida",
    },
    {
      id: 4,
      category: "electricity",
      description: "Electricity Bill",
      amount: 8500,
      date: "2025-10-28",
      status: "paid",
      notes: "October billing",
    },
    {
      id: 5,
      category: "cleaning",
      description: "Cleaning Supplies & Service",
      amount: 3500,
      date: "2025-11-03",
      status: "pending",
      notes: "Weekly cleaning",
    },
    {
      id: 6,
      category: "maintenance",
      description: "Kitchen Equipment Maintenance",
      amount: 5000,
      date: "2025-11-04",
      status: "pending",
      notes: "Oven repair",
    },
    {
      id: 7,
      category: "water",
      description: "Water Bill",
      amount: 2000,
      date: "2025-10-30",
      status: "paid",
      notes: "October billing",
    },
    {
      id: 8,
      category: "grocery",
      description: "Meat & Dairy",
      amount: 8000,
      date: "2025-11-04",
      status: "paid",
      notes: "Chicken, paneer, milk",
    },
  ])

  const [newExpense, setNewExpense] = useState({
    category: "grocery" as const,
    description: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  })

  const [isAddingExpense, setIsAddingExpense] = useState(false)
  const [timeRange, setTimeRange] = useState<"week" | "month" | "year">("month")

  const categoryConfig: Record<string, ExpenseCategory> = {
    salary: {
      name: "Staff Salary",
      icon: <Users className="w-5 h-5" />,
      color: "#e23744",
      budget: 100000,
      spent: expenses.filter((e) => e.category === "salary").reduce((sum, e) => sum + e.amount, 0),
    },
    grocery: {
      name: "Grocery & Food",
      icon: <ShoppingCart className="w-5 h-5" />,
      color: "#60b246",
      budget: 30000,
      spent: expenses.filter((e) => e.category === "grocery").reduce((sum, e) => sum + e.amount, 0),
    },
    rent: {
      name: "Rent",
      icon: <Home className="w-5 h-5" />,
      color: "#fc8019",
      budget: 50000,
      spent: expenses.filter((e) => e.category === "rent").reduce((sum, e) => sum + e.amount, 0),
    },
    electricity: {
      name: "Electricity",
      icon: <Zap className="w-5 h-5" />,
      color: "#f59e0b",
      budget: 15000,
      spent: expenses.filter((e) => e.category === "electricity").reduce((sum, e) => sum + e.amount, 0),
    },
    water: {
      name: "Water",
      icon: <Droplet className="w-5 h-5" />,
      color: "#3b82f6",
      budget: 5000,
      spent: expenses.filter((e) => e.category === "water").reduce((sum, e) => sum + e.amount, 0),
    },
    cleaning: {
      name: "Cleaning",
      icon: <Trash2 className="w-5 h-5" />,
      color: "#8b5cf6",
      budget: 8000,
      spent: expenses.filter((e) => e.category === "cleaning").reduce((sum, e) => sum + e.amount, 0),
    },
    maintenance: {
      name: "Maintenance",
      icon: <TrendingUp className="w-5 h-5" />,
      color: "#ec4899",
      budget: 20000,
      spent: expenses.filter((e) => e.category === "maintenance").reduce((sum, e) => sum + e.amount, 0),
    },
    other: {
      name: "Other",
      icon: <DollarSign className="w-5 h-5" />,
      color: "#6b7280",
      budget: 10000,
      spent: expenses.filter((e) => e.category === "other").reduce((sum, e) => sum + e.amount, 0),
    },
  }

  const handleAddExpense = () => {
    if (!newExpense.description || !newExpense.amount) {
      alert("Please fill in all required fields")
      return
    }

    const expense: Expense = {
      id: Math.max(...expenses.map((e) => e.id), 0) + 1,
      category: newExpense.category,
      description: newExpense.description,
      amount: Number.parseFloat(newExpense.amount),
      date: newExpense.date,
      status: "pending",
      notes: newExpense.notes,
    }

    setExpenses([...expenses, expense])
    setNewExpense({
      category: "grocery",
      description: "",
      amount: "",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    })
    setIsAddingExpense(false)
  }

  const handleDeleteExpense = (id: number) => {
    setExpenses(expenses.filter((e) => e.id !== id))
  }

  const handleToggleStatus = (id: number) => {
    setExpenses(expenses.map((e) => (e.id === id ? { ...e, status: e.status === "paid" ? "pending" : "paid" } : e)))
  }

  // Calculate totals
  const totalBudget = Object.values(categoryConfig).reduce((sum, cat) => sum + cat.budget, 0)
  const totalSpent = Object.values(categoryConfig).reduce((sum, cat) => sum + cat.spent, 0)
  const totalPending = expenses.filter((e) => e.status === "pending").reduce((sum, e) => sum + e.amount, 0)
  const totalPaid = expenses.filter((e) => e.status === "paid").reduce((sum, e) => sum + e.amount, 0)

  // Chart data
  const categoryChartData = Object.entries(categoryConfig).map(([key, config]) => ({
    name: config.name,
    spent: config.spent,
    budget: config.budget,
    remaining: Math.max(0, config.budget - config.spent),
  }))

  const pieData = Object.entries(categoryConfig).map(([key, config]) => ({
    name: config.name,
    value: config.spent,
    color: config.color,
  }))

  const dailyTrendData = [
    { date: "Nov 1", amount: 135000 },
    { date: "Nov 2", amount: 147500 },
    { date: "Nov 3", amount: 151000 },
    { date: "Nov 4", amount: 166500 },
  ]

  return (
    <div className="space-y-6">
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="manage">Manage</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Budget</p>
                    <p className="text-2xl font-bold text-primary">₹{totalBudget.toLocaleString()}</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Spent</p>
                    <p className="text-2xl font-bold text-destructive">₹{totalSpent.toLocaleString()}</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-destructive" />
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-xs text-muted-foreground">
                    {((totalSpent / totalBudget) * 100).toFixed(1)}% of budget
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Remaining Budget</p>
                    <p className="text-2xl font-bold text-chart-2">₹{(totalBudget - totalSpent).toLocaleString()}</p>
                  </div>
                  <TrendingDown className="w-8 h-8 text-chart-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Payments</p>
                    <p className="text-2xl font-bold text-accent">₹{totalPending.toLocaleString()}</p>
                  </div>
                  <Calendar className="w-8 h-8 text-accent" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Budget Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Budget vs Spent by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                  <Bar dataKey="budget" fill="#e8e8e8" name="Budget" />
                  <Bar dataKey="spent" fill="#e23744" name="Spent" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(categoryConfig).map(([key, config]) => {
              const percentage = (config.spent / config.budget) * 100
              const isOverBudget = config.spent > config.budget

              return (
                <Card key={key} className={isOverBudget ? "border-red-200 bg-red-50" : ""}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: config.color + "20" }}
                        >
                          <div style={{ color: config.color }}>{config.icon}</div>
                        </div>
                        <div>
                          <h3 className="font-semibold">{config.name}</h3>
                          <p className="text-xs text-muted-foreground">
                            {isOverBudget ? "Over budget" : "Within budget"}
                          </p>
                        </div>
                      </div>
                      <Badge variant={isOverBudget ? "destructive" : "secondary"}>{percentage.toFixed(0)}%</Badge>
                    </div>

                    <div className="space-y-2">
                      <Progress value={Math.min(percentage, 100)} className="h-2" />
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Spent</span>
                        <span className="font-semibold">₹{config.spent.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Budget</span>
                        <span>₹{config.budget.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm pt-2 border-t">
                        <span className="text-muted-foreground">Remaining</span>
                        <span className={isOverBudget ? "text-red-600 font-semibold" : "text-chart-2 font-semibold"}>
                          ₹{Math.abs(config.budget - config.spent).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          {/* Expense Distribution Pie Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Expense Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Details */}
          <Card>
            <CardHeader>
              <CardTitle>Category Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(categoryConfig).map(([key, config]) => (
                  <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: config.color + "20" }}
                      >
                        <div style={{ color: config.color }}>{config.icon}</div>
                      </div>
                      <div>
                        <p className="font-medium">{config.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {expenses.filter((e) => e.category === key).length} transactions
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">₹{config.spent.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">of ₹{config.budget.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          {/* Spending Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Daily Spending Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                  <Line type="monotone" dataKey="amount" stroke="#e23744" strokeWidth={2} dot={{ fill: "#e23744" }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Payment Status Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg bg-green-50">
                    <div>
                      <p className="font-medium text-green-900">Paid</p>
                      <p className="text-sm text-green-700">
                        {expenses.filter((e) => e.status === "paid").length} transactions
                      </p>
                    </div>
                    <p className="text-2xl font-bold text-green-600">₹{totalPaid.toLocaleString()}</p>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg bg-yellow-50">
                    <div>
                      <p className="font-medium text-yellow-900">Pending</p>
                      <p className="text-sm text-yellow-700">
                        {expenses.filter((e) => e.status === "pending").length} transactions
                      </p>
                    </div>
                    <p className="text-2xl font-bold text-yellow-600">₹{totalPending.toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Budget Health</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Overall Budget Utilization</span>
                      <span className="text-sm font-bold">{((totalSpent / totalBudget) * 100).toFixed(1)}%</span>
                    </div>
                    <Progress value={(totalSpent / totalBudget) * 100} className="h-3" />
                  </div>

                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-900">
                      <span className="font-semibold">Remaining Budget:</span> ₹
                      {(totalBudget - totalSpent).toLocaleString()}
                    </p>
                  </div>

                  <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                    <p className="text-sm text-amber-900">
                      <span className="font-semibold">Categories Over Budget:</span>{" "}
                      {Object.values(categoryConfig).filter((c) => c.spent > c.budget).length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="manage" className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Expense Transactions</h3>
            <Dialog open={isAddingExpense} onOpenChange={setIsAddingExpense}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Expense
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Expense</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select
                      value={newExpense.category}
                      onValueChange={(value: any) => setNewExpense((prev) => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="salary">Staff Salary</SelectItem>
                        <SelectItem value="grocery">Grocery & Food</SelectItem>
                        <SelectItem value="rent">Rent</SelectItem>
                        <SelectItem value="electricity">Electricity</SelectItem>
                        <SelectItem value="water">Water</SelectItem>
                        <SelectItem value="cleaning">Cleaning</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Input
                      id="description"
                      placeholder="e.g., Weekly grocery purchase"
                      value={newExpense.description}
                      onChange={(e) => setNewExpense((prev) => ({ ...prev, description: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount (₹) *</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0"
                      value={newExpense.amount}
                      onChange={(e) => setNewExpense((prev) => ({ ...prev, amount: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date">Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newExpense.date}
                      onChange={(e) => setNewExpense((prev) => ({ ...prev, date: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Input
                      id="notes"
                      placeholder="Additional notes..."
                      value={newExpense.notes}
                      onChange={(e) => setNewExpense((prev) => ({ ...prev, notes: e.target.value }))}
                    />
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleAddExpense} className="flex-1">
                      Add Expense
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsAddingExpense(false)}
                      className="flex-1 bg-transparent"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Expense List */}
          <div className="space-y-3">
            {expenses.map((expense) => {
              const config = categoryConfig[expense.category]
              return (
                <Card key={expense.id} className={expense.status === "pending" ? "border-yellow-200 bg-yellow-50" : ""}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center mt-1"
                          style={{ backgroundColor: config.color + "20" }}
                        >
                          <div style={{ color: config.color }}>{config.icon}</div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold">{expense.description}</h4>
                            <Badge variant={expense.status === "paid" ? "secondary" : "outline"}>
                              {expense.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{config.name}</p>
                          {expense.notes && <p className="text-xs text-muted-foreground mt-1">{expense.notes}</p>}
                          <p className="text-xs text-muted-foreground mt-1">{expense.date}</p>
                        </div>
                      </div>

                      <div className="text-right flex items-center gap-3">
                        <div>
                          <p className="text-lg font-bold">₹{expense.amount.toLocaleString()}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-transparent"
                            onClick={() => handleToggleStatus(expense.id)}
                          >
                            {expense.status === "paid" ? "Mark Pending" : "Mark Paid"}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-transparent text-destructive hover:text-destructive"
                            onClick={() => handleDeleteExpense(expense.id)}
                          >
                            <Trash className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
