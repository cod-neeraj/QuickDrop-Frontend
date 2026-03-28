import { useEffect, useMemo, useRef, useState } from "react"
import {
  ShoppingCart,
  Search,
  Eye,
  Package,
  Truck,
  CheckCircle,
  Clock,
  X
} from "lucide-react"

/* ---------- Types ---------- */

interface OrderDTO {
  order_id: string
  username: string
  totalAmount: number
  deliveryBoyName: string
  orderStatus: string
}

interface ProductDTO {
  productId: string
  name: string
  type: string
  brand: string
  color: string
  attribute: string
  price: number
  quantity: number
}

/* ---------- Component ---------- */

const Orders = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [orders, setOrders] = useState<OrderDTO[]>([])
  const [loading, setLoading] = useState(true)
  const [isOnline, setIsOnline] = useState(false)

  const [activeOrder, setActiveOrder] = useState<OrderDTO | null>(null)
  const [products, setProducts] = useState<ProductDTO[]>([])
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [updatingStatus, setUpdatingStatus] = useState(false)

  const socketRef = useRef<WebSocket | null>(null)

  /* ---------- Fetch Orders ---------- */

  const toggleOnlineStatus = async () => {
  const phone = localStorage.getItem("phoneNumber");
  if (!phone) return;

  const newStatus = !isOnline;

  try {
    const res = await fetch(
      `http://localhost:9090/seller/updateStatus/${newStatus ? "ONLINE" : "OFFLINE"}`,
      {
        method: "POST",
        credentials: "include",
      }
    );

    if (!res.ok) {
      console.error("Failed to update status");
      return;
    }

    // backend returns sellerId
    const sellerId = await res.text();

    // store sellerId for websocket use
    localStorage.setItem("sellerId", sellerId);

    setIsOnline(newStatus);
  } catch (err) {
    console.error("Status update failed", err);
  }
};

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch(
          "http://localhost:9090/seller/getOrderList",
          { credentials: "include" }
        )
        if (!res.ok) throw new Error("Failed to fetch orders")
          const data = await res.json();
        console.log("Fetched orders data:", data);
        setOrders(data.orders || [])
        setIsOnline(data.status === "ONLINE");
            } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  /* ---------- Fetch Products on View ---------- */

// useEffect(() => {
//   const connectSocket = async () => {
//     const phone = localStorage.getItem('phoneNumber');

//     if (!phone) return;

//    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
//   return;
// }

//     try {
//       const res = await fetch(
//         `http://localhost:9090/seller/updateStatus/${isOnline ? "ONLINE" : "OFFLINE"}`,
//         {
//           method: 'POST',
//           credentials: 'include',
//         }
//       );

//       if (!res.ok) {
//         console.error('Failed to update status');
//         return;
//       }

//       const sellerId = await res.text();

//       if (!sellerId) {
//         console.error('No sellerId returned');
//         return;
//       }

//       const socket = new WebSocket(
//         `ws://localhost:9090/ws?sellerId=${sellerId}`
//       );

//       socketRef.current = socket;

//       socket.onopen = () => {
//         console.log('✅ WebSocket connected for seller:', sellerId);
//       };

//       socket.onmessage = (event) => {
//         let msg;

//         try {
//           msg = JSON.parse(event.data);
//         } catch (e) {
//           console.error('Invalid JSON:', event.data);
//           return;
//         }

//         console.log('📩 Received message:', msg);


//         // 🔥 update active order separately
//         setActiveOrder((prev) => {
//           if (prev && prev.order_id === msg.order_id) {
//             return { ...prev, orderStatus: msg.orderStatus };
//           }
//           return prev;
//         });

//         // 🔥 update orders list
//        setOrders((prevOrders) => {
//   const exists = prevOrders.find(o => o.order_id === msg.order_id);

//   if (exists) {
//     return prevOrders.map(o =>
//       o.order_id === msg.order_id
//         ? { ...o, orderStatus: msg.orderStatus }
//         : o
//     );
//   }

//   return [
//     {
//       order_id: msg.order_id,
//       username: msg.username,
//       totalAmount: msg.totalAmount,
//       deliveryBoyName: msg.deliveryBoyName,
//       orderStatus: msg.orderStatus,
//     },
//     ...prevOrders,
//   ];
// });
//       };

//       socket.onclose = () => {
//         console.log('🔴 Seller OFFLINE');
//         socketRef.current = null;
//       };

//       socket.onerror = (err) => {
//         console.error('WebSocket error:', err);
//       };

//     } catch (err) {
//       console.error('Error connecting socket:', err);
//     }
//   };

//   if (isOnline) {
//     connectSocket();
//   } else {
//     // 🔥 close only when going offline
//     if (socketRef.current) {
//       socketRef.current.close();
//       socketRef.current = null;
//     }
//   }

//   // ✅ cleanup only on unmount (NOT on every render)
//   return () => {
//     if (!isOnline && socketRef.current) {
//       socketRef.current.close();
//       socketRef.current = null;
//     }
//   };

// }, [isOnline]); // ✅ only depend on isOnline
  
useEffect(() => {
  const sellerId = localStorage.getItem("sellerId");

  if (isOnline) {
    // 🔥 connect socket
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

      console.log("📩", msg);

      // update active order
      setActiveOrder((prev) => {
        if (prev && prev.order_id === msg.order_id) {
          return { ...prev, orderStatus: msg.orderStatus };
        }
        return prev;
      });

      // update list
      setOrders((prev) => {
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
        ];
      });
    };

    socket.onclose = () => {
      console.log("🔴 Socket closed");
      socketRef.current = null;
    };

    socket.onerror = (err) => {
      console.error("Socket error", err);
    };

  } else {
    // 🔥 disconnect socket
    if (socketRef.current) {
      socketRef.current.close();
      socketRef.current = null;
    }
  }

  // cleanup on unmount
  return () => {
    socketRef.current?.close();
    socketRef.current = null;
  };

}, [isOnline]);


useEffect(() => {
    if (!activeOrder) return

    const fetchProducts = async () => {
      try {
        setLoadingProducts(true)
        const res = await fetch(
          `http://localhost:9090/seller/getDetailOrderList/${activeOrder.order_id}`,
          { credentials: "include" }
        )
        if (!res.ok) throw new Error("Failed to fetch products")
        setProducts(await res.json())
      } catch (err) {
        console.error(err)
        setProducts([])
      } finally {
        setLoadingProducts(false)
      }
    }

    fetchProducts()
  }, [activeOrder])

  /* ---------- Update Status ---------- */

  const updateStatus = async (status: string) => {
    if (!activeOrder) return

    try {
      console.log("Updating status to:", status)
      setUpdatingStatus(true)
      await fetch(`http://localhost:9090/seller/updateOrderStatus/${activeOrder.order_id}/${status}`, {
        method: "PUT",
        credentials: "include",
      })

      // Optimistic update
      setActiveOrder({ ...activeOrder, orderStatus: status })
      setOrders((prev) =>
        prev.map((o) =>
          o.order_id === activeOrder.order_id
            ? { ...o, orderStatus: status }
            : o
        )
      )
    } finally {
      setUpdatingStatus(false)
    }
  }

  /* ---------- Status Counts ---------- */

  const statusCounts = useMemo(() => {
    return {
      placed: orders.filter((o) => o.orderStatus === "PLACED").length,
      processing: orders.filter((o) =>
        ["PACKED", "PROCESSING"].includes(o.orderStatus)
      ).length,
      shipped: orders.filter((o) =>
        ["SHIPPED", "OUT_FOR_DELIVERY"].includes(o.orderStatus)
      ).length,
      delivered: orders.filter((o) => o.orderStatus === "DELIVERED").length
    }
  }, [orders])

  /* ---------- Search ---------- */

  const filteredOrders = useMemo(() => {
    return orders.filter(
      (o) =>
        o.order_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.username.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [orders, searchTerm])

  /* ---------- Loading ---------- */

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        Loading orders...
      </div>
    )
  }

  /* ---------- UI ---------- */

  return (
    <div className="space-y-6 relative">
      {/* Header */}
      <div className="flex items-center gap-2">
        <ShoppingCart className="h-6 w-6 text-blue-600" />
        <h1 className="text-2xl font-bold">Orders</h1>
      </div>
      <button
        onClick={toggleOnlineStatus}
        className={`px-4 py-2 rounded text-white font-medium ${isOnline ? "bg-green-600" : "bg-gray-600"
          }`}
      >
        {isOnline ? "🟢 Online" : "🔴 Go Online"}
      </button>

      {/* ---------- STATUS BOXES (RESTORED) ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Processing", count: statusCounts.placed, icon: Clock, color: "text-yellow-600" },
          { label: "Accepted", count: statusCounts.processing, icon: Package, color: "text-blue-600" },
          { label: "Rejected", count: statusCounts.shipped, icon: Truck, color: "text-purple-600" },
          { label: "Packed", count: statusCounts.delivered, icon: CheckCircle, color: "text-green-600" },
          { label: "Delivered", count: statusCounts.delivered, icon: CheckCircle, color: "text-blue-600" }
        ].map((s) => (
          <div key={s.label} className="bg-white shadow rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className={`text-2xl font-bold ${s.color}`}>{s.count}</p>
              </div>
              <s.icon className={`h-8 w-8 ${s.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by order ID or customer name..."
            className="w-full border rounded-md pl-10 pr-3 py-2 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <div key={order.order_id} className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <h3 className="font-semibold">#{order.order_id}</h3>
                <p className="text-sm">Customer: {order.username}</p>
                <p className="text-sm text-gray-500">
                  Delivery: {order.deliveryBoyName || "Not Assigned"}
                </p>
                <p className="text-sm font-medium">
                  Status: {order.orderStatus}
                </p>
              </div>

              <div className="text-right">
                <p className="text-xl font-bold">₹ {order.totalAmount}</p>
                <button
                  onClick={() => setActiveOrder(order)}
                  className="mt-2 flex items-center border px-3 py-1 rounded text-sm"
                >
                  <Eye className="w-4 h-4 mr-1" /> View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ---------- SIDE DRAWER ---------- */}
      {activeOrder && (
        <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
          <div className="w-full max-w-md bg-white h-full p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">
                Order #{activeOrder.order_id}
              </h2>
              <button onClick={() => setActiveOrder(null)}>
                <X />
              </button>
            </div>

            {/* Order Info */}
            <div className="space-y-2 text-sm">
              <p><strong>Customer:</strong> {activeOrder.username}</p>
              <p><strong>Total:</strong> ₹ {activeOrder.totalAmount}</p>
              <p><strong>Delivery Boy:</strong> {activeOrder.deliveryBoyName || "—"}</p>
            </div>

            {/* Status Change */}
            <div className="mt-4">
              <label className="text-sm font-medium">Order Status</label>
              <select
                value={activeOrder.orderStatus}
                disabled={updatingStatus}
                onChange={(e) => updateStatus(e.target.value)}
                className="w-full border rounded p-2 text-sm mt-1"
              >
                <option value="PROCESSING">PROCESSING</option>
                <option value="ACCEPTED">ACCEPTED</option>
                <option value="REJECTED">REJECTED</option>
                <option value="PACKED">PACKED</option>
                <option value="SHIPPED">SHIPPED</option>
              </select>
            </div>



            {/* Products */}
            <div className="mt-6">
              <h3 className="font-semibold mb-2">Products</h3>

              {loadingProducts ? (
                <p className="text-sm text-gray-500">Loading products...</p>
              ) : (
                <div className="space-y-3">
                  {products.map((p) => (
                    <div key={p.productId} className="border rounded p-3 text-sm">
                      <p className="font-medium">{p.name}</p>
                      <p className="text-gray-500">
                        {p.brand} • {p.color} • {p.attribute}
                      </p>
                      <div className="flex justify-between mt-1">
                        <span>Qty: {p.quantity}</span>
                        <span>₹ {p.price}</span>
                      </div>
                    </div>
                  ))}

                  {products.length === 0 && (
                    <p className="text-sm text-gray-500">No products found</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Orders
