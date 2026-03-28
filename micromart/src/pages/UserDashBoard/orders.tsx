import { useEffect, useState } from "react";
import { useParams ,useNavigate} from "react-router-dom";

export interface Order {
  orderId: string;
  orderStatus: string;
  paymentMethod: string;
  paymentStatus: string;
  userAddress: string;
  orderDate: string;
  totalAmount: string;
}

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { phoneNumber } = useParams();
  const navigate = useNavigate();

  // 🔹 Fetch orders from API
  const fetchOrders = async () => {
    if (!phoneNumber) {
      setError("Phone number missing in URL");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      console.log("Fetching orders for phone number:", phoneNumber);

      const res = await fetch(
        `http://localhost:9090/customer/getOrders/${phoneNumber}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        }
      );

      if (!res.ok) {
        throw new Error(`Failed to fetch orders: ${res.status}`);
      }

      const data = await res.json();
      console.log("Fetched orders data:", data);

      // 🔹 Map backend → frontend contract
      const mappedOrders: Order[] = data.map((o: any) => ({
        orderId: o.order_id ?? o.orderId,
        orderStatus: o.orderStatus,
        paymentMethod: o.paymentMethod,
        paymentStatus: o.paymentStatus,
        userAddress: o.userAddress,
        orderDate: o.orderDate,
        totalAmount: o.totalAmount,
      }));

      setOrders(mappedOrders);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [phoneNumber]);

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#3674B5] to-[#578FCA] text-white rounded-lg p-6">
          <h1 className="text-3xl font-bold mb-2">Order History</h1>
          <p className="text-blue-100">Track and manage your orders</p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-10 text-gray-500">
            Loading orders...
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-10 text-red-500">
            {error}
          </div>
        )}

        {/* Orders Card List */}
        <div className="p-4 space-y-4">
          {!loading && !error && orders.length > 0 ? (
            orders.map((order, index) => (
              <div
                key={order.orderId ?? index}
                onClick={() => navigate(`/dashboard/${phoneNumber}/orders/${order.orderId}`)}
                className="p-4 bg-[#F5F0CD] rounded-lg space-y-3 cursor-pointer hover:shadow-md hover:bg-[#f0ebc2] transition"
              >

                {/* Top Row: Order ID + Date */}
                <div className="flex items-center justify-between">
                  <p className="font-medium text-[#3674B5]">
                    Order #{order.orderId}
                  </p>
                  <p className="text-sm text-gray-600">
                    {new Date(order.orderDate).toLocaleDateString()}
                  </p>
                </div>

                {/* Middle Row: Address */}
                <p className="text-sm text-gray-700 line-clamp-1">
                  📍 {order.userAddress}
                </p>

                {/* Bottom Row: Payment + Status + Amount */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  {/* Payment Info */}
                  <div className="flex items-center gap-4 text-sm text-gray-700">
                    <span>💳 {order.paymentMethod}</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${order.paymentStatus === "PAID"
                          ? "bg-green-100 text-green-800"
                          : order.paymentStatus === "PENDING"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </div>

                  {/* Order Status + Amount */}
                  <div className="flex items-center gap-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${order.orderStatus === "Delivered"
                          ? "bg-green-100 text-green-800"
                          : order.orderStatus === "Processing"
                            ? "bg-yellow-100 text-yellow-800"
                            : order.orderStatus === "Cancelled"
                              ? "bg-red-100 text-red-800"
                              : "bg-blue-100 text-blue-800"
                        }`}
                    >
                      {order.orderStatus}
                    </span>

                    <p className="font-semibold text-[#3674B5]">
                      ₹{Number(order.totalAmount).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            !loading &&
            !error && (
              <div className="text-center p-6 bg-gray-100 rounded-lg">
                <p className="text-gray-600 text-lg">
                  🛒 You haven’t placed any orders yet!
                </p>
                <button 
                className="mt-4 px-4 py-2 bg-[#3674B5] text-white rounded-lg hover:bg-[#2d5a96] transition"
                onClick={() => navigate("/search")}>
                  Browse Products
                </button>
              </div>
            )
          )}

        </div>
      </div>
    </>
  );
};

export default Orders;
