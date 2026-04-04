import { useEffect, useRef, useState } from "react"
import {
  Package,
  ShoppingCart,
  TrendingUp,
  DollarSign,
  Users,
  Eye,
  AlertTriangle,
} from "lucide-react"
import axios from "axios"

/* -------- Types -------- */

interface DashboardStats {
  seller_name: string
  total_products: number
  total_orders: number
  prev_month_orders: number
  pending_order: number
  monthly_revenue: number
  prev_month_revenue: number
}

interface OrderDTO {
  order_id: string
  username: string
  totalAmount: number
  deliveryBoyName: string
  orderStatus: string
}

interface LowStockProduct {
  productId: string
  defaultImageUrl: string
  name: string
  brand: string
  quantity: number
}

/* -------- Component -------- */


export function DashboardOverview() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [recentOrders, setRecentOrders] = useState<OrderDTO[]>([])

  const socketRef = useRef<WebSocket | null>(null)

  const [lowStockProducts, setLowStockProducts] = useState<LowStockProduct[]>([])
  const phoneNumber = localStorage.getItem("phoneNumber");

  const [isOnline, setIsOnline] = useState(
    localStorage.getItem("isOnline") === "true"
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setIsOnline(localStorage.getItem("isOnline") === "true");
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const sellerId = localStorage.getItem("sellerId");

    const connectSocket = () => {
      if (
        socketRef.current &&
        socketRef.current.readyState === WebSocket.OPEN
      ) {
        return;
      }

      if (!sellerId) {
        console.error("No sellerId found");
        return;
      }

      console.log("Attempting WebSocket connection with sellerId:", sellerId);

      const socket = new WebSocket(
        `ws://localhost:9090/ws?sellerId=${sellerId}`
      );

      socketRef.current = socket;

      socket.onopen = () => {
        console.log("✅ WebSocket connected:", sellerId);
      };

      socket.onmessage = (event) => {
        let msg;
        try {
          msg = JSON.parse(event.data);
        } catch {
          console.error("Invalid JSON:", event.data);
          return;
        }

        console.log("📩 RAW:", msg);

        if (!msg.order_id) return;

        console.log("📩 Parsed Order:", msg);

        // ✅ FIXED LOGIC (single clean update)
        setRecentOrders((prev) => {
          const exists = prev.find(o => o.order_id === msg.order_id);

          if (exists) {
            return prev.map(o =>
              o.order_id === msg.order_id
                ? { ...o, orderStatus: msg.orderStatus }
                : o
            );
          }

          return [
            {
              order_id: msg.order_id,
              username: msg.username,
              totalAmount: msg.totalAmount,
              deliveryBoyName: msg.deliveryBoyName,
              orderStatus: msg.orderStatus,
            },
            ...prev,
          ].slice(0, 10);
        });
      };

      socket.onclose = () => {
        console.log("🔴 Socket closed");

        if (localStorage.getItem("isOnline") === "true") {
          setTimeout(connectSocket, 3000);
        }
      };

      socket.onerror = (err) => {
        console.error("Socket error", err);
      };
    };

    if (isOnline) {
      connectSocket();
    } else {
      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }
    }

    return () => {
      socketRef.current?.close();
      socketRef.current = null;
    };

  }, [isOnline]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsResponse] = await Promise.all([
          axios.get(
            "http://localhost:9090/seller/getMainSellerDashBoardPageData",
            { withCredentials: true }
          ),
        ])

        setStats(statsResponse.data)

      } catch (err) {
        console.error("Failed to fetch dashboard data", err)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
    fetchLowStockProducts()
    const interval = setInterval(fetchDashboardData, 30000);

    return () => clearInterval(interval);

  }, [])

 const fetchLowStockProducts = async () => {
  if (!phoneNumber) return; // ✅ prevent bad call

  try {
    const res = await axios.get(
      `http://localhost:9091/product-shopkeeper/lowStockProducts/${phoneNumber}`,
      { withCredentials: true }
    );

    setLowStockProducts(res.data);

  } catch (err) {
    console.error("Failed to fetch low stock products", err);
  }
};

  if (loading) {
    return <div className="p-6">Loading dashboard...</div>
  }

  if (!stats) {
    return <div className="p-6 text-red-500">Failed to load dashboard</div>
  }

  /* -------- Calculations -------- */

  const revenueChange =
    stats.prev_month_revenue > 0
      ? ((stats.monthly_revenue - stats.prev_month_revenue) /
        stats.prev_month_revenue) *
      100
      : 0

  const orderChange =
    stats.prev_month_orders > 0
      ? ((stats.total_orders - stats.prev_month_orders) /
        stats.prev_month_orders) *
      100
      : 0

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "PROCESSING":
        return "bg-yellow-100 text-yellow-700"
      case "SHIPPED":
        return "bg-blue-100 text-blue-700"
      case "DELIVERED":
        return "bg-green-100 text-green-700"
      case "CANCELLED":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="space-y-6">

      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-lg text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {stats.seller_name}!
        </h1>
        <p className="opacity-80">
          Here's what's happening with your shop this month
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Products */}
        <div className="p-4 bg-white rounded-lg shadow">
          <div className="flex justify-between">
            <h3 className="text-sm text-gray-500">Total Products</h3>
            <Package className="h-5 w-5 text-blue-500" />
          </div>
          <div className="text-2xl font-bold mt-2">
            {stats.total_products}
          </div>
        </div>

        {/* Pending Orders */}
        <div className="p-4 bg-white rounded-lg shadow">
          <div className="flex justify-between">
            <h3 className="text-sm text-gray-500">Pending Orders</h3>
            <ShoppingCart className="h-5 w-5 text-purple-500" />
          </div>
          <div className="text-2xl font-bold mt-2">
            {stats.pending_order}
          </div>
        </div>

        {/* Monthly Revenue */}
        <div className="p-4 bg-white rounded-lg shadow">
          <div className="flex justify-between">
            <h3 className="text-sm text-gray-500">Monthly Revenue</h3>
            <DollarSign className="h-5 w-5 text-green-500" />
          </div>
          <div className="text-2xl font-bold mt-2">
            ₹{stats.monthly_revenue.toLocaleString()}
          </div>
          <div
            className={`flex items-center text-sm mt-1 ${revenueChange >= 0 ? "text-green-600" : "text-red-600"
              }`}
          >
            <TrendingUp
              className={`h-4 w-4 mr-1 ${revenueChange < 0 ? "rotate-180" : ""
                }`}
            />
            {Math.abs(revenueChange).toFixed(1)}% from last month
          </div>
        </div>

        {/* Total Orders */}
        <div className="p-4 bg-white rounded-lg shadow">
          <div className="flex justify-between">
            <h3 className="text-sm text-gray-500">Total Orders</h3>
            <Users className="h-5 w-5 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold mt-2">
            {stats.total_orders}
          </div>
          <div
            className={`flex items-center text-sm mt-1 ${orderChange >= 0 ? "text-green-600" : "text-red-600"
              }`}
          >
            <TrendingUp
              className={`h-4 w-4 mr-1 ${orderChange < 0 ? "rotate-180" : ""
                }`}
            />
            {Math.abs(orderChange).toFixed(1)}% from last month
          </div>
        </div>
      </div>

      {/* Middle Section: Low Stock + Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Low Stock Products */}
        <div className="p-6 bg-white rounded-lg shadow">
          <div className="flex items-center mb-4">
            <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
            <h3 className="font-semibold">Low Stock Products</h3>
          </div>

          <div className="space-y-3">
  {lowStockProducts.map((product) => (
    <div
      key={product.productId}
      className="flex justify-between items-center border p-3 rounded-lg"
    >
      {/* LEFT SIDE */}
      <div className="flex items-center gap-3">
        
        {/* ✅ PRODUCT IMAGE */}
        <img
          src={product.defaultImageUrl}
          alt={product.name}
          className="w-10 h-10 rounded object-cover border"
        />

        {/* ✅ NAME + BRAND */}
        <div>
          <p className="font-medium">{product.name}</p>
          <p className="text-xs text-gray-500">{product.brand}</p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <span
        className={`text-sm font-semibold ${
          product.quantity <= 2
            ? "text-red-700"
            : "text-red-500"
        }`}
      >
        {product.quantity} left
      </span>
    </div>
  ))}
</div>
        </div>

        <div className="p-6 bg-white rounded-lg shadow">
          <h3 className="font-semibold mb-4">Recent Orders</h3>

          {recentOrders.length === 0 ? (
            <p className="text-sm text-gray-500">
              No recent orders found.
            </p>
          ) : (
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {recentOrders.map((order) => (
                <div
                  key={order.order_id}
                  className="flex justify-between items-center border p-3 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{order.username}</p>
                    <p className="text-sm text-gray-500">
                      ₹{order.totalAmount.toLocaleString()}
                    </p>
                  </div>

                  <span
                    className={`text-xs px-3 py-1 rounded-full ${getStatusStyle(
                      order.orderStatus
                    )}`}
                  >
                    {order.orderStatus}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Quick Actions */}
      <div className="p-4 bg-white rounded-lg shadow">
        <h3 className="font-semibold mb-3">Quick Actions</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="h-20 flex flex-col items-center justify-center bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Package className="h-6 w-6" />
            <span className="mt-1 text-sm">Add Product</span>
          </button>

          <button className="h-20 flex flex-col items-center justify-center border rounded-lg hover:bg-gray-100">
            <Eye className="h-6 w-6" />
            <span className="mt-1 text-sm">View Analytics</span>
          </button>

          <button className="h-20 flex flex-col items-center justify-center border rounded-lg hover:bg-gray-100">
            <ShoppingCart className="h-6 w-6" />
            <span className="mt-1 text-sm">Process Orders</span>
          </button>
        </div>
      </div>

    </div>
  )
}
