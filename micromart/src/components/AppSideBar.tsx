import { NavLink, useLocation } from "react-router-dom"
import {
  User,
  Store,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  LogOut,
  Home,
} from "lucide-react"
import { useState } from "react"

const navigationItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Personal Info", url: "/personal", icon: User },
  { title: "Shop Info", url: "/shop", icon: Store },
  { title: "Products", url: "/products", icon: Package },
  { title: "Orders", url: "/orders", icon: ShoppingCart },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "Settings", url: "/settings", icon: Settings },
]

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const currentPath = location.pathname

  const toggleSidebar = () => setCollapsed(!collapsed)

  const getLinkClasses = (isActive: boolean) =>
    `flex items-center px-4 py-2 rounded-md transition-all ${
      isActive
        ? "bg-primary text-primary-foreground font-medium"
        : "text-sidebar-foreground hover:bg-accent/50"
    }`

  return (
    <aside
      className={`h-screen flex flex-col ${
        collapsed ? "w-14" : "w-64"
      } border-r border-sidebar-border bg-sidebar transition-all duration-300`}
    >
      <div className="p-4 flex items-center justify-between">
        <h2 className={`font-bold text-sidebar-foreground ${collapsed ? "text-sm" : "text-xl"}`}>
          {collapsed ? "S" : "ShopKeeper"}
        </h2>
        <button
          className="text-sm text-muted-foreground"
          onClick={toggleSidebar}
          title="Toggle Sidebar"
        >
          ||
        </button>
      </div>

      {!collapsed && (
        <p className="px-4 text-sm text-muted-foreground">Dashboard</p>
      )}

      <div className="px-4 mt-6">
        <p className="text-sm font-medium text-sidebar-foreground mb-2">Navigation</p>
        <nav className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.url}
                to={item.url}
                end
                className={({ isActive }) => getLinkClasses(isActive)}
              >
                <Icon className="h-5 w-5" />
                {!collapsed && <span className="ml-3">{item.title}</span>}
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="mt-auto px-4 pt-4">
        <button
          className="w-full flex items-center px-4 py-2 rounded-md text-sidebar-foreground hover:bg-destructive hover:text-destructive-foreground transition-all"
        >
          <LogOut className="h-5 w-5" />
          {!collapsed && <span className="ml-3">Logout</span>}
        </button>
      </div>
    </aside>
  )
}
