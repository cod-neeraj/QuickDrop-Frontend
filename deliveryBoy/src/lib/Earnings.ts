// // Earnings and analytics data management
// import { generateId } from './auth';
// import { getCompletedOrders } from './orders';

// export interface Earning {
//   id: string;
//   orderId: string;
//   orderNumber: string;
//   amount: number;
//   tip: number;
//   bonus: number;
//   total: number;
//   date: string;
//   paymentStatus: 'pending' | 'paid';
// }

// export interface DailyEarning {
//   date: string;
//   deliveries: number;
//   earnings: number;
//   tips: number;
//   bonus: number;
// }

// const EARNINGS_KEY = 'delivery_earnings';

// // Generate demo earnings data
// const generateDemoEarnings = (partnerId: string): Earning[] => {
//   const earnings: Earning[] = [];
//   const completedOrders = getCompletedOrders(partnerId);
  
//   completedOrders.forEach((order: any) => {
//     const tip = Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 10 : 0;
//     const bonus = Math.random() > 0.8 ? Math.floor(Math.random() * 20) + 5 : 0;
    
//     earnings.push({
//       id: generateId(),
//       orderId: order.id,
//       orderNumber: order.orderNumber,
//       amount: order.deliveryFee,
//       tip,
//       bonus,
//       total: order.deliveryFee + tip + bonus,
//       date: order.deliveredAt || order.createdAt,
//       paymentStatus: Math.random() > 0.2 ? 'paid' : 'pending',
//     });
//   });
  
//   // Add some historical earnings for the past 30 days
//   for (let i = 0; i < 60; i++) {
//     const date = new Date();
//     date.setDate(date.getDate() - Math.floor(Math.random() * 30));
    
//     const amount = Math.floor(Math.random() * 40) + 20;
//     const tip = Math.random() > 0.6 ? Math.floor(Math.random() * 30) + 10 : 0;
//     const bonus = Math.random() > 0.85 ? Math.floor(Math.random() * 25) + 10 : 0;
    
//     earnings.push({
//       id: generateId(),
//       orderId: generateId(),
//       orderNumber: `ORD${String(2000 + i).padStart(4, '0')}`,
//       amount,
//       tip,
//       bonus,
//       total: amount + tip + bonus,
//       date: date.toISOString(),
//       paymentStatus: 'paid',
//     });
//   }
  
//   return earnings.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
// };

// export const getEarnings = (partnerId: string): Earning[] => {
//   const key = `${EARNINGS_KEY}_${partnerId}`;
//   const earnings = localStorage.getItem(key);
  
//   if (!earnings) {
//     const demoEarnings = generateDemoEarnings(partnerId);
//     localStorage.setItem(key, JSON.stringify(demoEarnings));
//     return demoEarnings;
//   }
  
//   return JSON.parse(earnings);
// };

// export const saveEarnings = (partnerId: string, earnings: Earning[]) => {
//   localStorage.setItem(`${EARNINGS_KEY}_${partnerId}`, JSON.stringify(earnings));
// };

// export const getEarningsSummary = (partnerId: string) => {
//   const earnings = getEarnings(partnerId);
//   const today = new Date().toDateString();
//   const thisWeekStart = new Date();
//   thisWeekStart.setDate(thisWeekStart.getDate() - thisWeekStart.getDay());
//   const thisMonthStart = new Date();
//   thisMonthStart.setDate(1);
  
//   const todayEarnings = earnings
//     .filter(e => new Date(e.date).toDateString() === today)
//     .reduce((sum, e) => sum + e.total, 0);
  
//   const weekEarnings = earnings
//     .filter(e => new Date(e.date) >= thisWeekStart)
//     .reduce((sum, e) => sum + e.total, 0);
  
//   const monthEarnings = earnings
//     .filter(e => new Date(e.date) >= thisMonthStart)
//     .reduce((sum, e) => sum + e.total, 0);
  
//   const totalEarnings = earnings.reduce((sum, e) => sum + e.total, 0);
//   const totalTips = earnings.reduce((sum, e) => sum + e.tip, 0);
//   const totalBonus = earnings.reduce((sum, e) => sum + e.bonus, 0);
//   const pendingAmount = earnings
//     .filter(e => e.paymentStatus === 'pending')
//     .reduce((sum, e) => sum + e.total, 0);
  
//   return {
//     todayEarnings,
//     weekEarnings,
//     monthEarnings,
//     totalEarnings,
//     totalTips,
//     totalBonus,
//     pendingAmount,
//     totalDeliveries: earnings.length,
//     todayDeliveries: earnings.filter(e => new Date(e.date).toDateString() === today).length,
//   };
// };

// export const getDailyEarnings = (partnerId: string, days: number = 7): DailyEarning[] => {
//   const earnings = getEarnings(partnerId);
//   const dailyMap = new Map<string, DailyEarning>();
  
//   // Initialize last N days
//   for (let i = 0; i < days; i++) {
//     const date = new Date();
//     date.setDate(date.getDate() - i);
//     const dateStr = date.toISOString().split('T')[0];
//     dailyMap.set(dateStr, {
//       date: dateStr,
//       deliveries: 0,
//       earnings: 0,
//       tips: 0,
//       bonus: 0,
//     });
//   }
  
//   // Aggregate earnings
//   earnings.forEach(earning => {
//     const dateStr = earning.date.split('T')[0];
//     const existing = dailyMap.get(dateStr);
//     if (existing) {
//       existing.deliveries += 1;
//       existing.earnings += earning.amount;
//       existing.tips += earning.tip;
//       existing.bonus += earning.bonus;
//     }
//   });
  
//   return Array.from(dailyMap.values()).reverse();
// };

// export const getWeeklyEarnings = (partnerId: string): DailyEarning[] => {
//   return getDailyEarnings(partnerId, 7);
// };

// export const getMonthlyEarnings = (partnerId: string): DailyEarning[] => {
//   return getDailyEarnings(partnerId, 30);
// };