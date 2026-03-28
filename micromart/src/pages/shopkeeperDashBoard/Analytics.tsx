import { BarChart3, TrendingUp, TrendingDown, DollarSign, Users, Package, ShoppingCart } from "lucide-react"

const Analytics = () => {
  const metrics = [
    {
      title: "Total Revenue",
      value: "$24,580",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      description: "vs last month"
    },
    {
      title: "Total Orders",
      value: "1,247",
      change: "+8.2%",
      trend: "up",
      icon: ShoppingCart,
      description: "vs last month"
    },
    {
      title: "New Customers",
      value: "89",
      change: "-2.4%",
      trend: "down",
      icon: Users,
      description: "vs last month"
    },
    {
      title: "Products Sold",
      value: "3,456",
      change: "+15.3%",
      trend: "up",
      icon: Package,
      description: "vs last month"
    }
  ]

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
        {metrics.map((metric, index) => (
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
          <h3 className="text-lg font-semibold">Revenue Overview</h3>
          <p className="text-sm text-gray-500">Monthly revenue for the past 6 months</p>
          <div className="h-64 mt-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-primary mx-auto mb-2" />
              <p className="text-gray-500">Chart visualization would go here</p>
              <p className="text-sm text-gray-500">Revenue: $24,580 this month</p>
            </div>
          </div>
        </div>

        {/* Orders Chart */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border p-4 shadow-sm">
          <h3 className="text-lg font-semibold">Order Trends</h3>
          <p className="text-sm text-gray-500">Daily orders for the past 30 days</p>
          <div className="h-64 mt-4 bg-gradient-to-br from-secondary/10 to-accent/10 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <ShoppingCart className="h-12 w-12 text-secondary mx-auto mb-2" />
              <p className="text-gray-500">Chart visualization would go here</p>
              <p className="text-sm text-gray-500">1,247 orders this month</p>
            </div>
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
