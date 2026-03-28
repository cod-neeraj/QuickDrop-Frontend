// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../components/AuthContext';
// import DashboardLayout from '../components/DashBoardLayout';
// import { 
//   Package, MapPin, Phone, Clock, Search, 
//   CheckCircle2, XCircle, Truck, IndianRupee
// } from 'lucide-react';
// import { 
//   getAvailableOrders, getActiveOrders, getCompletedOrders, 
//    updateOrderStatus 
// } from '../lib/Order';
// import type { Order } from '../lib/Order';
// import { useToast } from '../hooks/useToast';
// import { cn } from '../lib/utils';

// const Orders = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate();
//   const { toast } = useToast();
  
//   const [availableOrders, setAvailableOrders] = useState<Order[]>([]);
//   const [activeOrders, setActiveOrders] = useState<Order[]>([]);
//   const [completedOrders, setCompletedOrders] = useState<Order[]>([]);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [activeTab, setActiveTab] = useState<'available' | 'active' | 'completed'>('available');

//   useEffect(() => {
//     if (!user) {
//       navigate('/auth');
//       return;
//     }

//     if (!user.isOnboarded) {
//       navigate('/onboarding');
//       return;
//     }

//     refreshData();
//   }, [user, navigate]);

//   const refreshData = () => {
//     if (!user) return;
//     setAvailableOrders(getAvailableOrders());
//     setActiveOrders(getActiveOrders(user.id));
//     setCompletedOrders(getCompletedOrders(user.id));
//   };

//   const handleAcceptOrder = (orderId: string) => {
//     if (!user) return;
//     updateOrderStatus(orderId, 'accepted', user.id);
//     toast({ title: 'Order accepted!', description: 'Navigate to pickup location.' });
//     refreshData();
//     setActiveTab('active');
//   };

//   const handleRejectOrder = (orderId: string) => {
//     toast({ title: 'Order skipped', description: 'Order will be shown to other partners.' });
//   };

//   const handleUpdateStatus = (
//     orderId: string,
//     status: 'picked_up' | 'on_the_way' | 'delivered'
//   ) => {
//     updateOrderStatus(orderId, status);

//     const messages = {
//       picked_up: 'Order picked up! Head to delivery location.',
//       on_the_way: 'On the way to customer.',
//       delivered: 'Order delivered successfully! 🎉',
//     };

//     toast({ title: messages[status] });
//     refreshData();
//   };

//   const getStatusBadge = (status: string) => {
//     const styles: Record<string, string> = {
//       pending: 'bg-muted text-muted-foreground',
//       accepted: 'bg-status-pending text-white',
//       picked_up: 'bg-status-active text-white',
//       on_the_way: 'bg-accent text-accent-foreground',
//       delivered: 'bg-status-completed text-white',
//       cancelled: 'bg-status-cancelled text-white',
//     };
//     return styles[status] || 'bg-muted text-muted-foreground';
//   };

//   const filterOrders = (orders: Order[]) => {
//     if (!searchQuery) return orders;
//     const query = searchQuery.toLowerCase();
//     return orders.filter(o => 
//       o.orderNumber.toLowerCase().includes(query) ||
//       o.customerName.toLowerCase().includes(query) ||
//       o.deliveryAddress.toLowerCase().includes(query)
//     );
//   };

//   const OrderCard = ({ order, type }: { order: Order; type: 'available' | 'active' | 'completed' }) => (
//     <div className="border border-border/50 rounded-xl p-4 space-y-4 hover:shadow-md transition-shadow">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
//             <Package className="w-5 h-5 text-primary" />
//           </div>
//           <div>
//             <p className="font-semibold">{order.orderNumber}</p>
//             <p className="text-sm text-muted-foreground">{order.customerName}</p>
//           </div>
//         </div>

//         <span className={cn('px-2 py-1 text-xs rounded-md', getStatusBadge(order.status))}>
//           {order.status.replace('_', ' ')}
//         </span>
//       </div>

//       {/* Addresses */}
//       <div className="space-y-2">
//         <div className="flex items-start gap-2">
//           <div className="w-6 h-6 rounded-full bg-status-pending/20 flex items-center justify-center mt-0.5">
//             <div className="w-2 h-2 rounded-full bg-status-pending" />
//           </div>
//           <div>
//             <p className="text-xs text-muted-foreground">Pickup</p>
//             <p className="text-sm">{order.pickupAddress}</p>
//           </div>
//         </div>

//         <div className="ml-3 border-l-2 border-dashed border-muted h-4" />

//         <div className="flex items-start gap-2">
//           <div className="w-6 h-6 rounded-full bg-status-completed/20 flex items-center justify-center mt-0.5">
//             <MapPin className="w-3 h-3 text-status-completed" />
//           </div>
//           <div>
//             <p className="text-xs text-muted-foreground">Delivery</p>
//             <p className="text-sm">{order.deliveryAddress}</p>
//           </div>
//         </div>
//       </div>

//       {/* Items */}
//       <div className="text-sm text-muted-foreground">
//         <span className="font-medium">Items:</span> {order.items.join(', ')}
//       </div>

//       {/* Footer */}
//       <div className="flex items-center justify-between pt-2 border-t border-border">
//         <div className="flex items-center gap-4 text-sm text-muted-foreground">
//           <span className="flex items-center gap-1">
//             <Truck className="w-4 h-4" />
//             {order.distance}
//           </span>
//           <span className="flex items-center gap-1">
//             <Clock className="w-4 h-4" />
//             {order.estimatedTime}
//           </span>
//         </div>

//         <div className="flex items-center gap-1 text-lg font-bold text-primary">
//           <IndianRupee className="w-4 h-4" />
//           {order.deliveryFee}
//         </div>
//       </div>

//       {/* Actions */}
//       {type === 'available' && (
//         <div className="flex gap-2">
//           <button
//             onClick={() => handleRejectOrder(order.id)}
//             className="flex-1 px-3 py-2 border rounded-md text-sm hover:bg-muted transition"
//           >
//             <XCircle className="w-4 h-4 inline mr-2" />
//             Skip
//           </button>

//           <button
//             onClick={() => handleAcceptOrder(order.id)}
//             className="flex-1 px-3 py-2 rounded-md gradient-primary text-primary-foreground text-sm"
//           >
//             <CheckCircle2 className="w-4 h-4 inline mr-2" />
//             Accept
//           </button>
//         </div>
//       )}

//       {type === 'active' && (
//         <div className="space-y-2">
//           <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
//             <Phone className="w-4 h-4 text-primary" />
//             <span className="text-sm">{order.customerPhone}</span>
//             <button className="ml-auto text-sm text-primary hover:underline">
//               Call
//             </button>
//           </div>

//           <div className="flex gap-2">
//             {order.status === 'accepted' && (
//               <button
//                 onClick={() => handleUpdateStatus(order.id, 'picked_up')}
//                 className="flex-1 px-3 py-2 rounded-md bg-primary text-primary-foreground text-sm"
//               >
//                 Mark Picked Up
//               </button>
//             )}

//             {order.status === 'picked_up' && (
//               <button
//                 onClick={() => handleUpdateStatus(order.id, 'on_the_way')}
//                 className="flex-1 px-3 py-2 rounded-md bg-primary text-primary-foreground text-sm"
//               >
//                 Start Delivery
//               </button>
//             )}

//             {order.status === 'on_the_way' && (
//               <button
//                 onClick={() => handleUpdateStatus(order.id, 'delivered')}
//                 className="flex-1 px-3 py-2 rounded-md gradient-primary text-primary-foreground text-sm"
//               >
//                 Complete Delivery
//               </button>
//             )}
//           </div>
//         </div>
//       )}

//       {type === 'completed' && order.deliveredAt && (
//         <div className="text-sm text-muted-foreground">
//           Delivered on {new Date(order.deliveredAt).toLocaleString()}
//         </div>
//       )}
//     </div>
//   );

//   if (!user) return null;

//   return (
//     <DashboardLayout>
//       <div className="space-y-6">
//         {/* Header */}
//         <div>
//           <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
//             Orders
//           </h1>
//           <p className="text-muted-foreground mt-1">
//             Manage your deliveries and view order history
//           </p>
//         </div>

//         {/* Search */}
//         <div className="relative">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//           <input
//             className="w-full pl-10 pr-3 py-2 border rounded-md bg-background"
//             placeholder="Search by order number, customer, or address..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//         </div>

//         {/* Tabs */}
//         <div className="grid grid-cols-3 border border-border rounded-lg overflow-hidden">
//           <button
//             onClick={() => setActiveTab('available')}
//             className={cn(
//               'py-2 text-sm flex items-center justify-center gap-2 transition',
//               activeTab === 'available'
//                 ? 'bg-muted text-foreground'
//                 : 'text-muted-foreground hover:bg-muted/50'
//             )}
//           >
//             <Package className="w-4 h-4" />
//             <span className="hidden sm:inline">Available</span>
//             <span className="ml-1 px-2 py-0.5 text-xs rounded-md bg-muted">
//               {availableOrders.length}
//             </span>
//           </button>

//           <button
//             onClick={() => setActiveTab('active')}
//             className={cn(
//               'py-2 text-sm flex items-center justify-center gap-2 transition',
//               activeTab === 'active'
//                 ? 'bg-muted text-foreground'
//                 : 'text-muted-foreground hover:bg-muted/50'
//             )}
//           >
//             <Truck className="w-4 h-4" />
//             <span className="hidden sm:inline">Active</span>
//             <span className="ml-1 px-2 py-0.5 text-xs rounded-md bg-muted">
//               {activeOrders.length}
//             </span>
//           </button>

//           <button
//             onClick={() => setActiveTab('completed')}
//             className={cn(
//               'py-2 text-sm flex items-center justify-center gap-2 transition',
//               activeTab === 'completed'
//                 ? 'bg-muted text-foreground'
//                 : 'text-muted-foreground hover:bg-muted/50'
//             )}
//           >
//             <CheckCircle2 className="w-4 h-4" />
//             <span className="hidden sm:inline">History</span>
//             <span className="ml-1 px-2 py-0.5 text-xs rounded-md bg-muted">
//               {completedOrders.length}
//             </span>
//           </button>
//         </div>

//         {/* Content */}
//         <div className="mt-6">
//           {activeTab === 'available' && (
//             <div className="grid md:grid-cols-2 gap-4">
//               {filterOrders(availableOrders).length === 0 ? (
//                 <div className="col-span-2 text-center py-12 text-muted-foreground">
//                   <Package className="w-16 h-16 mx-auto mb-4 opacity-30" />
//                   <p className="text-lg font-medium">No available orders</p>
//                   <p className="text-sm">New orders will appear here</p>
//                 </div>
//               ) : (
//                 filterOrders(availableOrders).map((order) => (
//                   <OrderCard key={order.id} order={order} type="available" />
//                 ))
//               )}
//             </div>
//           )}

//           {activeTab === 'active' && (
//             <div className="grid md:grid-cols-2 gap-4">
//               {filterOrders(activeOrders).length === 0 ? (
//                 <div className="col-span-2 text-center py-12 text-muted-foreground">
//                   <Truck className="w-16 h-16 mx-auto mb-4 opacity-30" />
//                   <p className="text-lg font-medium">No active deliveries</p>
//                   <p className="text-sm">Accept an order to start delivering</p>
//                 </div>
//               ) : (
//                 filterOrders(activeOrders).map((order) => (
//                   <OrderCard key={order.id} order={order} type="active" />
//                 ))
//               )}
//             </div>
//           )}

//           {activeTab === 'completed' && (
//             <div className="grid md:grid-cols-2 gap-4">
//               {filterOrders(completedOrders).length === 0 ? (
//                 <div className="col-span-2 text-center py-12 text-muted-foreground">
//                   <CheckCircle2 className="w-16 h-16 mx-auto mb-4 opacity-30" />
//                   <p className="text-lg font-medium">No completed deliveries yet</p>
//                   <p className="text-sm">Your delivery history will appear here</p>
//                 </div>
//               ) : (
//                 filterOrders(completedOrders).map((order) => (
//                   <OrderCard key={order.id} order={order} type="completed" />
//                 ))
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default Orders;
