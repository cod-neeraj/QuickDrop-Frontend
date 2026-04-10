import { useState, useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { SellerCard } from "../../components/OrderPage/SellerCard";
import { OrderTimeline } from "../../components/OrderPage/OrderTimeLine";

/* ---------- Types ---------- */

interface TimelineEvent {
  title: string;
  description: string;
  time: string;
  completed: boolean;
}

interface ProductData {
  id: number;
  productId: string;
  name: string;
  type: string;
  brand: string;
  color: string;
  attribute: string;
  price: number;
  quantity: number;
}

interface SellerData {
  id: number;
  sellerId: string;
  name: string;
  shopName: string;
  street: string;
  city: string;
  state: string;
  orderStatus: string;
  deliveryBoyStatus: string;
  productDetailsInfo: ProductData[];
}

interface OrderData {
  orderStatus: string;
  order_id: string;
  payment_id: string;
  paymentMethod: string;
  paymentStatus: string;
  userAddress: string;
  userId: string;
  username: string;
  orderDate: string;
  totalAmount: string;
  sellerInfo: SellerData[];
  deliveryBoyId: string;
  deliveryBoyName: string;
}

/* ---------- Order Flow ---------- */

const ORDER_FLOW = [
  "PLACED",
  "PACKED",
  "PICKEDUP",
  "SHIPPED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
] as const;

type OrderStep = typeof ORDER_FLOW[number];

/* ---------- Component ---------- */

const OrderPage = () => {
  const { orderId } = useParams<{ orderId: string }>();

  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);

  /* ---------- Helpers ---------- */

  const computeOrderStatus = (sellers: SellerData[]): OrderStep => {
    if (!sellers?.length) return "PLACED";

    const indices = sellers
      .map((s) => ORDER_FLOW.indexOf(s.orderStatus as OrderStep))
      .filter((i) => i >= 0);

    return ORDER_FLOW[Math.min(...indices)] ?? "PLACED";
  };

  const generateTimeline = (finalStatus: OrderStep): TimelineEvent[] => {
    const currentIndex = ORDER_FLOW.indexOf(finalStatus);

    return ORDER_FLOW.map((step, index) => ({
      title: step.replace(/_/g, " "),
      description: `Order ${step.toLowerCase().replace(/_/g, " ")}`,
      completed: index <= currentIndex,
      time: "—",
    }));
  };

  /* ---------- Fetch ---------- */

  useEffect(() => {
    if (!orderId) return;

    const fetchOrder = async () => {
      try {
        const res = await fetch(
          `http://localhost:9090/customer/orderDetails/${orderId}`,
          { credentials: "include" }
        );

        if (!res.ok) throw new Error("Fetch failed");

        const data = await res.json();
        const orderObj: OrderData = Array.isArray(data) ? data[0] : data;

        setOrder({
          ...orderObj,
          orderStatus: computeOrderStatus(orderObj.sellerInfo),
        });
      } catch (err) {
        console.error(err);
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);
useEffect(() => {
  console.log("Connecting SSE...");

  const eventSource = new EventSource(
    `http://localhost:9090/seller/order/stream/${orderId}`,
  );

  eventSource.onopen = () => {
    console.log("SSE CONNECTED");
  };

  eventSource.onmessage = (event) => {
    console.log("SSE DATA:", event.data);
  };

    eventSource.addEventListener("order-update", (event) => {
    console.log("INIT DATA:", event.data);
  });
  eventSource.onerror = (err) => {
    console.error("SSE ERROR:", err);
  };

  return () => {
    console.log("Closing SSE");
    eventSource.close();
  };
}, [orderId]);

  const timeline = useMemo(() => {
    if (!order) return [];
    return generateTimeline(order.orderStatus as OrderStep);
  }, [order]);

  /* ---------- States ---------- */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Loading order details...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Order not found
      </div>
    );
  }

  /* ---------- UI ---------- */

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">

        {/* ---------- Header ---------- */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Order #{order.order_id}
            </h1>
            <p className="text-sm text-muted-foreground">
              Placed on {order.orderDate}
            </p>
          </div>

          <span className="px-4 py-2 rounded-full text-sm font-semibold bg-primary/10 text-primary">
            {order.orderStatus.replace(/_/g, " ")}
          </span>
        </div>

        {/* ---------- Main Grid ---------- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT */}
          <div className="lg:col-span-2 space-y-6">

            {/* Order Summary */}
            <div className="bg-card border rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Total Amount</p>
                  <p className="text-lg font-semibold">₹ {order.totalAmount}</p>
                </div>

                <div>
                  <p className="text-muted-foreground">Payment</p>
                  <p className="font-medium">
                    {order.paymentMethod} — {order.paymentStatus}
                  </p>
                </div>

                <div>
                  <p className="text-muted-foreground">Customer</p>
                  <p className="font-medium">{order.username}</p>
                </div>

                <div>
                  <p className="text-muted-foreground">Delivery Partner</p>
                  <p className="font-medium">
                    {order.deliveryBoyName || "Not Assigned"}
                  </p>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="bg-card border rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-2">Delivery Address</h2>
              <p className="text-sm leading-relaxed">{order.userAddress}</p>
            </div>

            {/* Sellers */}
            <div className="bg-card border rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-6">Sellers & Items</h2>

              <div className="space-y-6">
                {order.sellerInfo.map((seller) => (
                  <SellerCard key={seller.id} {...seller} />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="bg-card border rounded-xl p-6 h-fit sticky top-6">
            <h2 className="text-lg font-semibold mb-6">Order Progress</h2>
            <OrderTimeline events={timeline} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrderPage;
