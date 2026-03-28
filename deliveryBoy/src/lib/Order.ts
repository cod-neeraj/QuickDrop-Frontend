// // Orders management with demo data
// import { generateId } from './auth';

// export type OrderStatus = 'pending' | 'accepted' | 'picked_up' | 'on_the_way' | 'delivered' | 'cancelled';

// export interface Order {
//   id: string;
//   orderNumber: string;
//   customerName: string;
//   customerPhone: string;
//   pickupAddress: string;
//   deliveryAddress: string;
//   items: string[];
//   totalAmount: number;
//   deliveryFee: number;
//   distance: string;
//   estimatedTime: string;
//   status: OrderStatus;
//   createdAt: string;
//   acceptedAt?: string;
//   pickedUpAt?: string;
//   deliveredAt?: string;
//   deliveryPartnerId?: string;
// }

// const ORDERS_KEY = 'delivery_orders';

// // Generate demo orders
// const generateDemoOrders = (): Order[] => {
//   const customerNames = ['Rahul Sharma', 'Priya Patel', 'Amit Kumar', 'Sneha Gupta', 'Vikash Singh', 'Anita Reddy', 'Rajesh Verma', 'Meera Nair'];
//   const restaurants = ['Pizza Palace', 'Biryani House', 'Curry Corner', 'Dosa Delight', 'Burger Barn', 'Wok & Roll', 'Tandoori Nights', 'Sweet Treats'];
//   const areas = ['Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield', 'Electronic City', 'Marathahalli', 'Jayanagar', 'BTM Layout'];
  
//   const orders: Order[] = [];
  
//   // Generate 20 demo orders with various statuses
//   for (let i = 0; i < 20; i++) {
//     const statuses: OrderStatus[] = ['pending', 'pending', 'pending', 'accepted', 'picked_up', 'on_the_way', 'delivered', 'delivered', 'delivered', 'delivered'];
//     const status = statuses[i % statuses.length];
//     const customer = customerNames[i % customerNames.length];
//     const restaurant = restaurants[i % restaurants.length];
//     const pickupArea = areas[i % areas.length];
//     const deliveryArea = areas[(i + 3) % areas.length];
    
//     const order: Order = {
//       id: generateId(),
//       orderNumber: `ORD${String(1000 + i).padStart(4, '0')}`,
//       customerName: customer,
//       customerPhone: `+91 98765${String(43210 + i).slice(-5)}`,
//       pickupAddress: `${restaurant}, ${pickupArea}, Bangalore`,
//       deliveryAddress: `${Math.floor(Math.random() * 500) + 1}, ${['1st', '2nd', '3rd', '4th'][i % 4]} Cross, ${deliveryArea}, Bangalore`,
//       items: [`${['Chicken', 'Paneer', 'Veg', 'Egg'][i % 4]} ${['Biryani', 'Pizza', 'Burger', 'Thali'][i % 4]}`, `${['Coke', 'Sprite', 'Water', 'Lassi'][i % 4]}`],
//       totalAmount: Math.floor(Math.random() * 500) + 150,
//       deliveryFee: Math.floor(Math.random() * 30) + 20,
//       distance: `${(Math.random() * 8 + 1).toFixed(1)} km`,
//       estimatedTime: `${Math.floor(Math.random() * 20) + 15} mins`,
//       status,
//       createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
//       ...(status !== 'pending' && { acceptedAt: new Date(Date.now() - Math.random() * 60 * 60 * 1000).toISOString() }),
//       ...((['picked_up', 'on_the_way', 'delivered'].includes(status)) && { pickedUpAt: new Date(Date.now() - Math.random() * 30 * 60 * 1000).toISOString() }),
//       ...(status === 'delivered' && { deliveredAt: new Date(Date.now() - Math.random() * 15 * 60 * 1000).toISOString() }),
//     };
    
//     orders.push(order);
//   }
  
//   return orders;
// };

// export const getOrders = (): Order[] => {
//   const orders = localStorage.getItem(ORDERS_KEY);
//   if (!orders) {
//     // Initialize with demo data
//     const demoOrders = generateDemoOrders();
//     localStorage.setItem(ORDERS_KEY, JSON.stringify(demoOrders));
//     return demoOrders;
//   }
//   return JSON.parse(orders);
// };

// export const saveOrders = (orders: Order[]) => {
//   localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
// };

// export const updateOrderStatus = (orderId: string, status: OrderStatus, partnerId?: string): Order | null => {
//   const orders = getOrders();
//   const index = orders.findIndex(o => o.id === orderId);
  
//   if (index === -1) return null;
  
//   const now = new Date().toISOString();
//   const updates: Partial<Order> = { status };
  
//   if (status === 'accepted' && partnerId) {
//     updates.acceptedAt = now;
//     updates.deliveryPartnerId = partnerId;
//   } else if (status === 'picked_up') {
//     updates.pickedUpAt = now;
//   } else if (status === 'delivered') {
//     updates.deliveredAt = now;
//   }
  
//   orders[index] = { ...orders[index], ...updates };
//   saveOrders(orders);
  
//   return orders[index];
// };

// export const getAvailableOrders = (): Order[] => {
//   return getOrders().filter(o => o.status === 'pending');
// };

// export const getActiveOrders = (partnerId: string): Order[] => {
//   return getOrders().filter(o => 
//     o.deliveryPartnerId === partnerId && 
//     ['accepted', 'picked_up', 'on_the_way'].includes(o.status)
//   );
// };

// export const getCompletedOrders = (partnerId: string): Order[] => {
//   return getOrders().filter(o => 
//     o.deliveryPartnerId === partnerId && 
//     o.status === 'delivered'
//   );
// };

// export const getOrderStats = (partnerId: string) => {
//   const completed = getCompletedOrders(partnerId);
//   const active = getActiveOrders(partnerId);
  
//   const totalEarnings = completed.reduce((sum, o) => sum + o.deliveryFee, 0);
//   const todayEarnings = completed
//     .filter(o => new Date(o.deliveredAt!).toDateString() === new Date().toDateString())
//     .reduce((sum, o) => sum + o.deliveryFee, 0);
  
//   return {
//     totalDeliveries: completed.length,
//     activeOrders: active.length,
//     totalEarnings,
//     todayEarnings,
//   };
// };
