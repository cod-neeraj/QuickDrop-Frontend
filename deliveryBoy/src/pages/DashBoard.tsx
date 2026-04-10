import { useEffect, useState, useRef } from 'react';
import DashboardLayout from '../components/DashBoardLayout';
import { Package, IndianRupee, TrendingUp, CheckCircle2 } from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { cn } from '../lib/utils';

/* -------------------- TYPES -------------------- */
type User = {
  deliveryBoyId: string;
  name: string;
  phoneNumber: string;
  isActive: boolean;
  isOnboarded: boolean;
};

type OrderStatus =
  | 'OPEN'
  | 'accepted'
  | 'picked_up'
  | 'out_for_delivery'
  | 'delivered';

type LiveOrder = {
  orderId: string;
  orderNumber: string;
  pickupAddress: string;
  deliveryAddress: string;
  status: OrderStatus;
  earnings: number;
};

type SellerInfo = {
  sellerId: string;
  shopName: string;
  name: string;
  street: string;
  city: string;
  state: string;
  orderStatus: string;
  deliveryBoyStatus: string;
};

type ActiveOrderApi = {
  order_id: string;
  orderStatus: string;
  orderDate: string | null;
  totalAmount: number;
  userAddress: string;
  userId: string;
  username: string;
  sellerInfoList: SellerInfo[];
};

/* -------------------- HELPERS -------------------- */
const mapBackendStatus = (status: string): OrderStatus => {
  switch (status) {
    case 'SHIPPED':
      return 'picked_up';
    case 'OUT_FOR_DELIVERY':
      return 'out_for_delivery';
    case 'DELIVERED':
      return 'delivered';
    default:
      return 'accepted';
  }
};

/* -------------------- COMPONENT -------------------- */
const Dashboard = () => {
  const { toast } = useToast();
  const socketRef = useRef<WebSocket | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [isOnline, setIsOnline] = useState(false);
  const [isOutForDelivery, setIsOutForDelivery] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [liveOrders, setLiveOrders] = useState<LiveOrder[]>([]);
  const [activeOrder, setActiveOrder] = useState<ActiveOrderApi | null>(null);

  const [stats, setStats] = useState({
    activeOrders: 0,
    todayEarnings: 0,
    weekEarnings: 0,
    todayDeliveries: 0,
  });

  /* -------------------- RESTORE ACTIVE ORDER -------------------- */
  useEffect(() => {
    const storedOrderId = localStorage.getItem('activeOrderId');
    if (!storedOrderId) return;
    fetchActiveOrder(storedOrderId);
  }, []);

  const acceptOrder = async (order: LiveOrder) => {
    try {
      const res = await fetch(
        `http://localhost:1234/deliveryBoy/order/acceptOrder/${order.orderId}`,
        { method: 'POST', credentials: 'include' }
      );

      if (!res.ok) {
        toast({ title: 'Failed to accept order' });
        return;
      }

      localStorage.setItem('activeOrderId', order.orderId);

      setLiveOrders((prev) =>
        prev.filter((o) => o.orderId !== order.orderId)
      );

      await fetchActiveOrder(order.orderId);

      toast({ title: 'Order accepted successfully' });
    } catch {
      toast({ title: 'Failed to accept order' });
    }
  };

  useEffect(() => {
    if (activeOrder) {
      setLiveOrders([]);
    }
  }, [activeOrder]);

  /* -------------------- FETCH ACTIVE ORDER -------------------- */
  const fetchActiveOrder = async (orderId: string) => {
    // if (activeOrder) {
    //   toast({ title: "You already have an active order" });
    //   return;
    // }

    try {
      const res = await fetch(
        `http://localhost:9090/customer/orderDetails/deliveryBoy/${orderId}`
      );

      if (!res.ok) {
        localStorage.removeItem('activeOrderId');
        return;
      }

      const data: ActiveOrderApi = await res.json();
      console.log("Fetched active order:", data);

      setActiveOrder(data);

      setStats((prev) => ({
        ...prev,
        activeOrders: 1,
      }));

      setUser((prev) =>
        prev ? { ...prev, isActive: false } : prev
      );
    } catch {
      localStorage.removeItem('activeOrderId');
    }
  };

  /* -------------------- SELLER PICK STATUS -------------------- */
  const updateSellerPickup = async (
    sellerIndex: number,
    status: 'PICKED' | 'NOT_PICKED'
  ) => {
    if (!activeOrder) return;
    console.log(`Updating seller ${activeOrder.sellerInfoList[sellerIndex].sellerId} to ${status}`);


    try {
      const res = await fetch(
        `http://localhost:1234/deliver/updateOrderStatus/${status}/${activeOrder.order_id}/${activeOrder.sellerInfoList[sellerIndex].sellerId}`,
        { method: 'POST', credentials: 'include' }
      );


      if (!res.ok) {
        toast({ title: 'Failed to update seller' });
        return;
      }

      toast({ title: `Seller ${sellerIndex + 1} ${status}` });

      fetchActiveOrder(activeOrder.order_id);
    } catch {
      toast({ title: 'Error updating seller status' });
    }
  };

  /* -------------------- MARK DELIVERED -------------------- */
  const markDelivered = async () => {
    if (!activeOrder) return;

    try {
      const res = await fetch(
        `http://localhost:1234/deliver/markDelivered/${activeOrder.order_id}`,
        { method: 'POST', credentials: 'include' }
      );


      if (!res.ok) {
        toast({ title: 'Failed to mark delivered' });
        return;
      }

      toast({ title: 'Order Delivered ✅' });

      localStorage.removeItem('activeOrderId');
      setActiveOrder(null);
    } catch {
      toast({ title: 'Server error' });
    }
  };
  const outForDelivery = async () => {
    if (!activeOrder) return;

    try {
      const res = await fetch(
        `http://localhost:1234/deliver/outForDelivery/${activeOrder.order_id}`,
        { method: 'POST', credentials: 'include' }
      );

      if (!res.ok) {
        toast({ title: 'Failed to mark Out For Delivery' });
        return;
      }

      setIsOutForDelivery(true); // 🔥 important
      toast({ title: 'Order is now Out For Delivery 🚚' });

    } catch {
      toast({ title: 'Server error' });
    }
  };


  /* -------------------- TOGGLE ONLINE -------------------- */
  const toggleStatus = async () => {
    if (!user?.deliveryBoyId) return;

    setIsUpdatingStatus(true);

    try {
      const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        }
      );

      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      const newStatus = isOnline ? 'OFFLINE' : 'ONLINE';

      const res = await fetch(
        `http://localhost:1234/deliver/goLiveOrOffline/${newStatus}/${longitude}/${latitude}`,
        { method: 'POST', credentials: 'include' }
      );

      if (!res.ok) {
        toast({ title: 'Failed to update status' });
        return;
      }

      setIsOnline(!isOnline);

      if (!isOnline) {
        const socket = new WebSocket(
          `ws://localhost:1234/ws?phone=${user.phoneNumber}`
        );
        socketRef.current = socket;
      } else {
        socketRef.current?.close();
        socketRef.current = null;
      }

      toast({ title: `You are now ${newStatus}` });
    } catch {
      toast({ title: 'Location permission required or server error' });
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  /* -------------------- LOAD DASHBOARD -------------------- */
  useEffect(() => {
    loadBasicDashboardData();
  }, []);

  const loadBasicDashboardData = async () => {
    try {
      const res = await fetch(
        `http://localhost:1234/deliveryBoy/dashBoard/basicDetails`,
        { credentials: 'include' }
      );

      const data = await res.json();
      if (!res.ok) return;

      const isFree = !data.activeOrder;

      setUser({
        deliveryBoyId: data.deliveryBoyId,
        phoneNumber: data.phoneNumber,
        name: data.name ?? 'Delivery Partner',
        isActive: isFree,
        isOnboarded: true,
      });

      setStats({
        activeOrders: isFree ? 0 : 1,
        todayEarnings: data.todayEarnings ?? 0,
        weekEarnings: data.thisWeekEarnings ?? 0,
        todayDeliveries: data.todayDeliveries ?? 0,
      });

      setIsOnline(data.status === 'ONLINE');
    } catch {
      toast({ title: 'Failed to load dashboard' });
    }
  };

  /* -------------------- WEBSOCKET -------------------- */
  useEffect(() => {
    if (!user?.deliveryBoyId || !isOnline) return;

    const socket = new WebSocket(
      `ws://localhost:1234/ws?phone=${user.phoneNumber}`
    );

    socketRef.current = socket;

    socket.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      console.log("WebSocket message received:", msg);


      setLiveOrders((prev) =>
        prev.some((o) => o.orderId === msg.orderId)
          ? prev
          : [
            ...prev,
            {
              orderId: msg.orderId,
              orderNumber: msg.orderId,
              pickupAddress: "N/A",
              deliveryAddress: msg.droplocation,
              status: msg.orderStatus,
              earnings: msg.orderEarnings,
            },
          ]
      );
      if (msg.orderStatus === "ASSIGNED") {
        setLiveOrders((prev) =>
          prev.filter((o) => o.orderId !== msg.orderId)
        );
      }
    };

    return () => socket.close();
  }, [user, isOnline]);

  const allPicked =
    activeOrder?.sellerInfoList.every(
      (seller) => seller.deliveryBoyStatus === "PICKED"
    ) ?? false;

  /* -------------------- UI -------------------- */
  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            Welcome back, {user.name.split(' ')[0]} 👋
          </h1>

          <button
            onClick={toggleStatus}
            className={cn(
              'px-4 py-2 rounded-md',
              isOnline ? 'bg-red-500' : 'bg-green-600',
              'text-white'
            )}
          >
            {isOnline ? 'Go Offline' : 'Go Online'}
          </button>
        </div>

        {/* LIVE ORDERS */}
        <div className="border p-4 rounded-xl">
          <h2 className="font-semibold mb-2">Live Orders</h2>

          {liveOrders.map((o) => (
            <div key={o.orderId} className="border p-3 mb-2 rounded">
              <p>{o.deliveryAddress}</p>
              <p>Earnings: ₹{o.earnings}</p>
              <button onClick={() => acceptOrder(o)}>Accept</button>
            </div>
          ))}
        </div>

        {/* ACTIVE ORDER */}
        {activeOrder && (
          <div className="border p-4 rounded-xl space-y-4">

            <div className="bg-gray-50 p-3 rounded">
              <p><strong>PhoneNumber:</strong> {activeOrder.username}</p>
              <p><strong>Drop:</strong> {activeOrder.userAddress}</p>
              <p><strong>Amount:</strong> ₹{activeOrder.totalAmount}</p>
            </div>

            {activeOrder.sellerInfoList.map((seller, index) => (
              <div key={index} className="border p-3 rounded space-y-2">
                <p className="font-semibold">{seller.shopName}</p>
                <p>{seller.street}, {seller.city}</p>

                <p className="text-sm">
                  Status:
                  <span className="font-semibold ml-1">
                    {seller.orderStatus}
                  </span>
                </p>

                {/* DROPDOWN */}
                <select
                  value={
                    seller.deliveryBoyStatus === "PICKED" ? "PICKED" : "NOT_PICKED"
                  }
                  onChange={(e) =>
                    updateSellerPickup(
                      index,
                      e.target.value as "PICKED" | "NOT_PICKED"
                    )
                  }
                  className="border px-3 py-1 rounded w-full"
                >
                  <option value="NOT_PICKED">Not Picked</option>
                  <option value="PICKED">Picked</option>
                </select>
              </div>
            ))}

            {/* 🚚 OUT FOR DELIVERY BUTTON */}
            <button
              onClick={outForDelivery}
              disabled={!allPicked || isOutForDelivery}
              className={cn(
                "w-full py-2 rounded text-white",
                allPicked && !isOutForDelivery
                  ? "bg-blue-600"
                  : "bg-gray-400 cursor-not-allowed"
              )}
            >
              {allPicked
                ? isOutForDelivery
                  ? "Out for Delivery Started"
                  : "Start Out For Delivery"
                : "Pick all items first"}
            </button>

            {/* ✅ MARK DELIVERED BUTTON */}
            <button
              onClick={markDelivered}
              disabled={!isOutForDelivery}
              className={cn(
                "w-full py-2 rounded text-white",
                isOutForDelivery
                  ? "bg-green-600"
                  : "bg-gray-400 cursor-not-allowed"
              )}
            >
              {isOutForDelivery
                ? "Mark Delivered"
                : "Start delivery first"}
            </button>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
};

export default Dashboard;