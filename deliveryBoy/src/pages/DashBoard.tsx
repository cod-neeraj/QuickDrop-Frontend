import { useEffect, useState, useRef } from 'react';
import DashboardLayout from '../components/DashBoardLayout';
import { Package, IndianRupee, TrendingUp, CheckCircle2 } from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { cn } from '../lib/utils';

/* -------------------- TYPES -------------------- */
type User = {
  id: string;
  name: string;
  isActive: boolean;
  isOnboarded: boolean;
};

type OrderStatus =
  | 'OPEN'
  | 'accepted'
  | 'picked_up'
  | 'on_the_way'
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
  shopName: string;
  name: string;
  street: string;
  city: string;
  state: string;
  orderStatus: string;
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
      return 'on_the_way';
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
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [liveOrders, setLiveOrders] = useState<LiveOrder[]>([]);
  const [activeOrder, setActiveOrder] = useState<LiveOrder | null>(null);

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
        {
          method: 'POST',
          credentials: 'include',
        }
      );

      if (!res.ok) {
        toast({ title: 'Failed to accept order' });
        return;
      }

      // ✅ store active order (important for refresh)
      localStorage.setItem('activeOrderId', order.orderId);

      // ✅ remove from live orders UI
      setLiveOrders((prev) =>
        prev.filter((o) => o.orderId !== order.orderId)
      );

      // ✅ fetch full active order details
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
  const fetchActiveOrder = async (orderId: string) => {
    if (activeOrder) {
      toast({ title: "You already have an active order" });
      return;
    }
    try {
      const res = await fetch(
        `http://localhost:9090/customer/orderDetails/deliveryBoy/${orderId}`
      );

      if (!res.ok) {
        localStorage.removeItem('activeOrderId');
        return;
      }

      const data: ActiveOrderApi = await res.json();
      const seller = data.sellerInfoList[0];

      const pickup = `${seller.shopName}, ${seller.street}, ${seller.city}, ${seller.state}`;

      setActiveOrder({
        orderId: data.order_id,
        orderNumber: data.order_id,
        pickupAddress: pickup,
        deliveryAddress: data.userAddress,
        status: mapBackendStatus(seller.orderStatus),
        earnings: data.totalAmount,
      });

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

  const handleUpdateStatus = async (
    status: 'NOT_PICKED' | 'PICKED'
  ) => {
    if (!activeOrder) return;

    try {
      const res = await fetch(
        `http://localhost:1234/deliver/updateOrderStatus/${status}/${activeOrder.orderId}/9999999999`,
        {
          method: 'POST',
          credentials: 'include',
        }
      );

      if (!res.ok) {
        toast({ title: 'Failed to update status' });
        return;
      }

      toast({ title: `Order marked as ${status}` });
    } catch {
      toast({ title: 'Server error while updating status' });
    }
  };

  const toggleStatus = async () => {
    if (!user?.id) return;

    setIsUpdatingStatus(true);

    try {
      // get current location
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
        {
          method: 'POST',
          credentials: 'include',
        }
      );

      if (!res.ok) {
        toast({ title: 'Failed to update status' });
        return;
      }

      // update UI state
      setIsOnline(!isOnline);

      // manage websocket connection
      if (!isOnline) {
        // going ONLINE → open socket
        const socket = new WebSocket(
          `ws://localhost:1234/ws?phone=${user.id}`
        );
        socketRef.current = socket;
      } else {
        // going OFFLINE → close socket
        socketRef.current?.close();
        socketRef.current = null;
      }

      toast({
        title: `You are now ${newStatus}`,
      });
    } catch (err) {
      toast({
        title: 'Location permission required or server error',
      });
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
        id: data.phoneNumber,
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
    if (!user?.id || !isOnline) return;

    const socket = new WebSocket(
      `ws://localhost:1234/ws?phone=${user.id}`
    );

    socketRef.current = socket;

    socket.onmessage = (event) => {
      const msg = JSON.parse(event.data);

      if (msg.orderStatus !== 'OPEN') return;

      setLiveOrders((prev) =>
        prev.some((o) => o.orderId === msg.orderId)
          ? prev
          : [...prev, { ...msg }]
      );
    };

    return () => socket.close();
  }, [user, isOnline]);

  /* -------------------- STATUS COLOR -------------------- */
  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'accepted':
        return 'bg-yellow-500 text-white';
      case 'picked_up':
        return 'bg-blue-500 text-white';
      case 'on_the_way':
        return 'bg-purple-500 text-white';
      case 'delivered':
        return 'bg-green-600 text-white';
      default:
        return 'bg-gray-300';
    }
  };

  if (!user) return null;

  const statCards = [
    {
      title: "Today's Earnings",
      value: `₹${stats.todayEarnings}`,
      icon: IndianRupee,
    },
    {
      title: 'Active Orders',
      value: stats.activeOrders,
      icon: Package,
    },
    {
      title: "Today's Deliveries",
      value: stats.todayDeliveries,
      icon: CheckCircle2,
    },
    {
      title: 'This Week',
      value: `₹${stats.weekEarnings}`,
      icon: TrendingUp,
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">
              Welcome back, {user.name.split(' ')[0]} 👋
            </h1>
            <p className="text-muted-foreground">
              Live delivery dashboard
            </p>
          </div>

          <button
            onClick={() => { toggleStatus() }}
            className={cn(
              'px-4 py-2 rounded-md text-sm font-medium',
              isOnline
                ? 'bg-red-500 text-white'
                : 'bg-green-600 text-white'
            )}
          >
            {isOnline ? 'Go Offline' : 'Go Online'}
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s, i) => (
            <div key={i} className="border rounded-xl p-6">
              <p className="text-sm text-muted-foreground">
                {s.title}
              </p>
              <p className="text-2xl font-bold">{s.value}</p>
            </div>
          ))}
        </div>

        {/* LIVE ORDERS */}
        <div className="border rounded-xl p-4">
          <h2 className="text-lg font-semibold mb-2">
            Live Order Offers
          </h2>

          {liveOrders.length === 0 && (
            <p className="text-muted-foreground text-sm">
              No new orders right now.
            </p>
          )}

          {liveOrders.map((order) => (
            <div
              key={order.orderId}
              className="border rounded-lg p-4 mb-3"
            >
              <p className="font-semibold">
                {order.orderNumber}
              </p>
              <p className="text-sm">
                Drop: {order.deliveryAddress}
              </p>
              <p className="text-sm font-medium">
                ₹{order.earnings}
              </p>

              <button
                onClick={() => acceptOrder(order)}
                className="mt-2 px-3 py-1 bg-primary text-white rounded"
              >
                Accept Order
              </button>
            </div>
          ))}
        </div>

        {/* ACTIVE ORDER */}
        <div className="border rounded-xl p-4">
          <h2 className="text-lg font-semibold mb-2">
            My Active Order
          </h2>

          {!activeOrder && (
            <p className="text-muted-foreground text-sm">
              No active order right now.
            </p>
          )}

          {activeOrder && (
            <div className="border rounded-lg p-4 space-y-3">
              <div className="flex justify-between">
                <p className="font-semibold">
                  {activeOrder.orderNumber}
                </p>
                <span
                  className={cn(
                    'px-2 py-1 text-xs rounded-full',
                    getStatusColor(activeOrder.status)
                  )}
                >
                  {activeOrder.status}
                </span>
              </div>

              <p className="text-sm">
                <strong>Pickup:</strong>{' '}
                {activeOrder.pickupAddress}
              </p>

              <p className="text-sm">
                <strong>Drop:</strong>{' '}
                {activeOrder.deliveryAddress}
              </p>

              <p className="text-sm font-medium">
                Amount: ₹{activeOrder.earnings}
              </p>

              <div className="mt-3">
                <label className="text-sm font-medium">
                  Update Pickup Status
                </label>

                <select
                  defaultValue=""
                  onChange={(e) =>
                    handleUpdateStatus(
                      e.target.value as
                      | 'NOT_PICKED'
                      | 'PICKED'
                    )
                  }
                  className="mt-1 w-full border rounded-md px-3 py-2"
                >
                  <option value="" disabled>
                    Select status
                  </option>
                  <option value="NOT_PICKED">
                    Not Picked
                  </option>
                  <option value="PICKED">Picked</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;