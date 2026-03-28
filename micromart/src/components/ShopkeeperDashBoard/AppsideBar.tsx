import { useState } from "react"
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
  Menu,
} from "lucide-react"

const navigationItems = [
  { title: "Dashboard", url: "/shopkeeper-dashboard/:sellerPhoneNumber", icon: Home },
  { title: "Personal Info", url: "/shopkeeper-dashboard/:sellerPhoneNumber/personal", icon: User },
  { title: "Shop Info", url: "/shopkeeper-dashboard/:sellerPhoneNumber/shop", icon: Store },
  { title: "Products", url: "/shopkeeper-dashboard/:sellerPhoneNumber/products", icon: Package },
  { title: "Orders", url: "/shopkeeper-dashboard/:sellerPhoneNumber/orders", icon: ShoppingCart },
  { title: "Analytics", url: "/shopkeeper-dashboard/:sellerPhoneNumber/analytics", icon: BarChart3 },
  { title: "Settings", url: "/shopkeeper-dashboard/:sellerPhoneNumber/settings", icon: Settings },
]

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const currentPath = location.pathname

  return (
    <div
      className={`flex flex-col h-screen backdrop-blur-md border-r bg-white/70 dark:bg-gray-900/60 dark:border-gray-800 transition-all duration-300 shadow-sm
        ${collapsed ? "w-16" : "w-64"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b dark:border-gray-800">
        <h2
          className={`font-semibold tracking-wide text-gray-900 dark:text-gray-100 transition-all ${
            collapsed ? "text-sm" : "text-xl"
          }`}
        >
          {collapsed ? "S" : "ShopKeeper"}
        </h2>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <Menu className="h-5 w-5 text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navigationItems.map((item) => (
          <NavLink
            key={item.title}
            to={item.url}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all
              ${
                isActive
                  ? "bg-primary text-white shadow-sm"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
              }`
            }
          >
            <item.icon
              className={`h-5 w-5 transition ${
                currentPath === item.url ? "opacity-100" : "opacity-75"
              }`}
            />
            {!collapsed && (
              <span className="whitespace-nowrap">{item.title}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer / Logout */}
      <div className="p-3 border-t dark:border-gray-800">
        <button
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 transition-all"
        >
          <LogOut className="h-5 w-5" />
          {!collapsed && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </div>
  )
}
