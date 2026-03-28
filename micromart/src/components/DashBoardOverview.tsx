import {
  Package,
  ShoppingCart,
  TrendingUp,
  DollarSign,
  Users,
  Eye,
  Plus,
  ArrowUpRight,
} from "lucide-react"

export function DashboardOverview() {
  const stats = [
    {
      title: "Total Products",
      value: "248",
      change: "+12%",
      icon: Package,
      color: "text-primary",
    },
    {
      title: "Pending Orders",
      value: "18",
      change: "+3",
      icon: ShoppingCart,
      color: "text-secondary",
    },
    {
      title: "Monthly Revenue",
      value: "$12,450",
      change: "+18%",
      icon: DollarSign,
      color: "text-accent",
    },
    {
      title: "Total Customers",
      value: "1,247",
      change: "+5%",
      icon: Users,
      color: "text-primary",
    },
  ]

  const recentOrders = [
    { id: "#ORD-001", customer: "John Doe", amount: "$85.50", status: "Pending", time: "2 min ago" },
    { id: "#ORD-002", customer: "Jane Smith", amount: "$124.00", status: "Processing", time: "15 min ago" },
    { id: "#ORD-003", customer: "Mike Johnson", amount: "$67.25", status: "Completed", time: "1 hour ago" },
    { id: "#ORD-004", customer: "Sarah Wilson", amount: "$203.75", status: "Pending", time: "2 hours ago" },
  ]

  const lowStockProducts = [
    { name: "Wireless Headphones", stock: 3, sku: "SKU-001" },
    { name: "Smartphone Case", stock: 7, sku: "SKU-002" },
    { name: "USB Cable", stock: 12, sku: "SKU-003" },
    { name: "Power Bank", stock: 5, sku: "SKU-004" },
  ]

  const getStatusClass = (status: string) => {
    if (status === "Completed") return "bg-primary text-white"
    if (status === "Processing") return "bg-secondary text-white"
    return "border border-gray-300 text-gray-600"
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-secondary p-6 rounded-lg text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome back, John!</h1>
        <p className="text-sm opacity-80">Here's what's happening with your shop today</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="rounded-lg border bg-white p-4 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between pb-2">
              <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-sm text-muted-foreground flex items-center">
              <TrendingUp className="h-4 w-4 mr-1 text-green-500" />
              {stat.change} from last month
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="rounded-lg border p-4 bg-white shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-lg font-semibold">Recent Orders</h2>
              <p className="text-sm text-muted-foreground">Latest customer orders</p>
            </div>
            <button className="flex items-center text-sm border px-3 py-1.5 rounded-md hover:bg-gray-100">
              View All
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </button>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-md bg-muted/30">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{order.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-md ${getStatusClass(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{order.amount}</p>
                  <p className="text-xs text-muted-foreground">{order.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="rounded-lg border p-4 bg-white shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-lg font-semibold text-orange-600">Low Stock Alert</h2>
              <p className="text-sm text-muted-foreground">Products running low on inventory</p>
            </div>
            <button className="flex items-center text-sm px-3 py-1.5 rounded-md bg-orange-100 text-orange-700 hover:bg-orange-200">
              <Plus className="h-4 w-4 mr-1" />
              Restock
            </button>
          </div>
          <div className="space-y-3">
            {lowStockProducts.map((product, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-md bg-orange-50 border border-orange-200">
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-muted-foreground">{product.sku}</p>
                </div>
                <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-md">
                  {product.stock} left
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-lg border p-4 bg-white shadow-sm">
        <h2 className="text-lg font-semibold mb-1">Quick Actions</h2>
        <p className="text-sm text-muted-foreground mb-4">Common tasks to manage your shop</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="h-20 bg-primary text-white rounded-md flex flex-col justify-center items-center space-y-1 hover:bg-primary/90">
            <Package className="h-6 w-6" />
            <span className="text-sm font-medium">Add Product</span>
          </button>
          <button className="h-20 border text-gray-700 rounded-md flex flex-col justify-center items-center space-y-1 hover:bg-gray-50">
            <Eye className="h-6 w-6" />
            <span className="text-sm font-medium">View Analytics</span>
          </button>
          <button className="h-20 border text-gray-700 rounded-md flex flex-col justify-center items-center space-y-1 hover:bg-gray-50">
            <ShoppingCart className="h-6 w-6" />
            <span className="text-sm font-medium">Process Orders</span>
          </button>
        </div>
      </div>
    </div>
  )
}
