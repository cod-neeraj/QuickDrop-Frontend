import { BarChart3, TrendingUp, TrendingDown, DollarSign, Users, Package, ShoppingCart } from "lucide-react"
import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts"

interface Metric {
  totalRevenue: number;
  totalRevenueLastMonth: number;
  orders: number;
  ordersLastMonth: number;
  productSell: number;
  productSellLastMonth: number;
}

const Analytics = () => {
  const [metrics, setMetrics] = useState<Metric | null>(null)
  const [graphData, setGraphData] = useState<any[]>([])
  const [orderGraphData, setOrderGraphData] = useState<any[]>([])
  const [customDate, setCustomDate] = useState("")
  const [range, setRange] = useState("30d")
  const [ordercustomDate, setOrderCustomDate] = useState("")
  const [orderRange, setOrderRange] = useState("30d")
  const sellerId = localStorage.getItem("sellerId");
  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await fetch(
          `http://localhost:9090/seller/getAnalytics/${sellerId}`,
          { credentials: "include" }
        )

        const data = await res.json()
        console.log("Analytics data:", data)

        setMetrics(data)

      } catch (err) {
        console.error(err)
      }
    }

    fetchAnalytics()
  }, [])
  useEffect(() => {
    const fetchGraph = async () => {
      try {
        let startDate = ""
        let endDate = new Date().toISOString().split("T")[0]

        const today = new Date()

        if (range === "7d") {
          const d = new Date()
          d.setDate(today.getDate() - 7)
          startDate = d.toISOString().split("T")[0]
        } else if (range === "30d") {
          const d = new Date()
          d.setDate(today.getDate() - 30)
          startDate = d.toISOString().split("T")[0]
        }
        else if (range === "custom" && !customDate) {
          return;
        }
        else if (range === "custom" && customDate) {
          startDate = customDate
        }
        console.log("Fetching graph data with:", { sellerId, startDate, endDate })

        const res = await fetch(
          `http://localhost:9090/seller/getGraph/${sellerId}/${startDate}/${endDate}`,
          { credentials: "include" }
        )

        const data = await res.json()

        console.log("Graph data:", data)
        const formatData = data.map((item: any) => {
          const date = new Date(item.label)

          return {
            ...item,
            label: date.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short"
            })
          }
        })

        setGraphData(formatData)

      } catch (err) {
        console.error(err)
      }
    }

    if (sellerId) fetchGraph()
  }, [range,customDate])
  useEffect(() => {
    const fetchGraph = async () => {
      try {
        let startDate = ""
        let endDate = new Date().toISOString().split("T")[0]

        const today = new Date()

        if (orderRange === "7d") {
          const d = new Date()
          d.setDate(today.getDate() - 7)
          startDate = d.toISOString().split("T")[0]
        } else if (orderRange === "30d") {
          const d = new Date()
          d.setDate(today.getDate() - 30)
          startDate = d.toISOString().split("T")[0]
        }
        else if (orderRange === "custom" && !ordercustomDate) {
          return;
        }
        else if (orderRange === "custom" && ordercustomDate) {
          startDate = ordercustomDate
        }
        console.log("Fetching graph data with:", { sellerId, startDate, endDate })

        const res = await fetch(
          `http://localhost:9090/seller/getOrderGraph/${sellerId}/${startDate}/${endDate}`,
          { credentials: "include" }
        )

        const data = await res.json()

        console.log("Graph data:", data)
        const formatData = data.map((item: any) => {
          const date = new Date(item.label)

          return {
            ...item,
            label: date.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short"
            })
          }
        })

        setOrderGraphData(formatData)

      } catch (err) {
        console.error(err)
      }
    }

    if (sellerId) fetchGraph()
  }, [orderRange, ordercustomDate])


  const dashboardMetrics = metrics ? [
    {
      title: "Revenue",
      value: `₹${metrics.totalRevenue}`,
      change: metrics.totalRevenue - metrics.totalRevenueLastMonth,
      trend: metrics.totalRevenue >= metrics.totalRevenueLastMonth ? "up" : "down",
      description: "vs last month",
      icon: DollarSign
    },
    {
      title: "Orders",
      value: metrics.orders,
      change: metrics.orders - metrics.ordersLastMonth,
      trend: metrics.orders >= metrics.ordersLastMonth ? "up" : "down",
      description: "vs last month",
      icon: ShoppingCart
    },
    {
      title: "Products Sold",
      value: metrics.productSell,
      change: metrics.productSell - metrics.productSellLastMonth,
      trend: metrics.productSell >= metrics.productSellLastMonth ? "up" : "down",
      description: "vs last month",
      icon: Package
    }
  ] : []


  const topProducts = [
    { name: "Wireless Headphones", sales: 124, revenue: "$9,916" },
    { name: "Smartphone Case", sales: 98, revenue: "$2,450" },
    { name: "USB Cable", sales: 187, revenue: "$2,989" },
    { name: "Power Bank", sales: 76, revenue: "$3,040" },
    { name: "Wireless Mouse", sales: 65, revenue: "$1,947" }
  ]

  const recentActivity = [
    { action: "New order received", details: "#ORD-1247 - $89.50", time: "2 minutes ago" },
    { action: "Product stock updated", details: "Wireless Headphones - 15 units", time: "15 minutes ago" },
    { action: "Customer registered", details: "john.doe@example.com", time: "1 hour ago" },
    { action: "Order shipped", details: "#ORD-1245 to Alice Johnson", time: "2 hours ago" },
    { action: "Payment received", details: "$156.75 from Bob Smith", time: "3 hours ago" }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <BarChart3 className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold">Analytics & Reports</h1>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardMetrics.map((metric, index) => (
          <div key={index} className="bg-white dark:bg-gray-900 rounded-xl border p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-row items-center justify-between pb-2">
              <h3 className="text-sm font-medium text-gray-500">{metric.title}</h3>
              <metric.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">{metric.value}</div>
              <div className="flex items-center space-x-2">
                {metric.trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-green-500" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                )}
                <span className={`text-sm font-medium ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                  {metric.change}
                </span>
                <span className="text-sm text-gray-500">{metric.description}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border p-4 shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Revenue Overview</h3>
              <p className="text-sm text-gray-500">Sales trend</p>
            </div>

            {/* 🔥 Filter */}
            <div className="flex gap-2">
              <button onClick={() => setRange("7d")} className="px-3 py-1 border rounded">7D</button>
              <button onClick={() => setRange("30d")} className="px-3 py-1 border rounded">30D</button>
              <button onClick={() => setRange("custom")} className="px-3 py-1 border rounded">Custom</button>
            </div>
          </div>
          {range === "custom" && (
            <input
              type="date"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              className="border px-2 py-1 rounded"
            />
          )}

          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={graphData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis
                  dataKey="label"
                  angle={-30}
                  textAnchor="end"
                  height={60}
                  interval="preserveStartEnd"
                  tick={{ fontSize: 12 }}
                />

                <YAxis />

                <Tooltip formatter={(value) => [`₹${value}`, "Revenue"]} />

                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders Chart */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border p-4 shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Orders Overview</h3>
              <p className="text-sm text-gray-500">Order trend</p>
            </div>

            {/* 🔥 Filter */}
            <div className="flex gap-2">
              <button onClick={() => setOrderRange("7d")} className="px-3 py-1 border rounded">7D</button>
              <button onClick={() => setOrderRange("30d")} className="px-3 py-1 border rounded">30D</button>
              <button onClick={() => setOrderRange("custom")} className="px-3 py-1 border rounded">Custom</button>
            </div>
          </div>
          {orderRange === "custom" && (
            <input
              type="date"
              value={ordercustomDate}
              onChange={(e) => setOrderCustomDate(e.target.value)}
              className="border px-2 py-1 rounded"
            />
          )}

          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={orderGraphData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis
                  dataKey="label"
                  angle={-30}
                  textAnchor="end"
                  height={60}
                  interval="preserveStartEnd"
                  tick={{ fontSize: 12 }}
                />

                <YAxis />

                <Tooltip formatter={(value) => [value, "Orders"]} />

              <Line dataKey="orders" stroke="#22c55e" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border p-4 shadow-sm">
          <h3 className="text-lg font-semibold">Top Selling Products</h3>
          <p className="text-sm text-gray-500">Best performing products this month</p>
          <div className="mt-4 space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-100 dark:bg-gray-800">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-gray-500">{product.sales} sales</p>
                  </div>
                </div>
                <div className="text-right font-semibold">{product.revenue}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border p-4 shadow-sm">
          <h3 className="text-lg font-semibold">Recent Activity</h3>
          <p className="text-sm text-gray-500">Latest shop activities and updates</p>
          <div className="mt-4 space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.details}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border p-4 shadow-sm">
        <h3 className="text-lg font-semibold">Performance Summary</h3>
        <p className="text-sm text-gray-500">Overall business performance indicators</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">94%</div>
            <p className="text-sm text-gray-500 mb-1">Customer Satisfaction</p>
            <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-md">Excellent</span>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary mb-2">2.3 days</div>
            <p className="text-sm text-gray-500 mb-1">Avg. Processing Time</p>
            <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-md">Good</span>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">98.5%</div>
            <p className="text-sm text-gray-500 mb-1">Order Fulfillment Rate</p>
            <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-md">Outstanding</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
