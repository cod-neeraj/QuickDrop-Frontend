// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../components/AuthContext';
// import DashboardLayout from '../components/DashBoardLayout';
// import { 
//   IndianRupee, TrendingUp, Calendar, Gift, 
//   Wallet, ArrowUpRight, ArrowDownRight, Clock
// } from 'lucide-react';
// // import { 
// //   getEarningsSummary, getEarnings, getWeeklyEarnings, 
// //   getMonthlyEarnings, Earning, DailyEarning 
// // } from '../lib/Earnings';
// import {
//   BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   AreaChart, Area
// } from 'recharts';
// import { cn } from '../lib/utils';

// const Earnings = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate();
  
//   const [summary, setSummary] = useState({
//     todayEarnings: 0,
//     weekEarnings: 0,
//     monthEarnings: 0,
//     totalEarnings: 0,
//     totalTips: 0,
//     totalBonus: 0,
//     pendingAmount: 0,
//     totalDeliveries: 0,
//     todayDeliveries: 0,
//   });

//   const [earnings, setEarnings] = useState<Earning[]>([]);
//   const [weeklyData, setWeeklyData] = useState<DailyEarning[]>([]);
//   const [monthlyData, setMonthlyData] = useState<DailyEarning[]>([]);
//   const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');

//   useEffect(() => {
//     if (!user) {
//       navigate('/auth');
//       return;
//     }

//     if (!user.isOnboarded) {
//       navigate('/onboarding');
//       return;
//     }

//     setSummary(getEarningsSummary(user.id));
//     setEarnings(getEarnings(user.id).slice(0, 20));
//     setWeeklyData(getWeeklyEarnings(user.id));
//     setMonthlyData(getMonthlyEarnings(user.id));
//   }, [user, navigate]);

//   const formatDate = (dateStr: string) => {
//     const date = new Date(dateStr);
//     return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
//   };

//   const formatChartDate = (dateStr: string) => {
//     const date = new Date(dateStr);
//     return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
//   };

//   const chartData = timeRange === 'week' ? weeklyData : monthlyData;

//   const statCards = [
//     { 
//       title: "Today's Earnings", 
//       value: summary.todayEarnings, 
//       icon: IndianRupee, 
//       trend: '+12%',
//       trendUp: true,
//       color: 'text-status-completed',
//       bgColor: 'bg-status-completed/10'
//     },
//     { 
//       title: 'This Week', 
//       value: summary.weekEarnings, 
//       icon: Calendar, 
//       trend: '+8%',
//       trendUp: true,
//       color: 'text-primary',
//       bgColor: 'bg-primary/10'
//     },
//     { 
//       title: 'This Month', 
//       value: summary.monthEarnings, 
//       icon: TrendingUp, 
//       trend: '+15%',
//       trendUp: true,
//       color: 'text-accent',
//       bgColor: 'bg-accent/10'
//     },
//     { 
//       title: 'Pending Payout', 
//       value: summary.pendingAmount, 
//       icon: Wallet, 
//       trend: 'Next: Mon',
//       trendUp: null,
//       color: 'text-status-pending',
//       bgColor: 'bg-status-pending/10'
//     },
//   ];

//   const bonusCards = [
//     { 
//       title: 'Total Tips', 
//       value: summary.totalTips, 
//       icon: Gift,
//       description: 'From happy customers'
//     },
//     { 
//       title: 'Bonuses Earned', 
//       value: summary.totalBonus, 
//       icon: TrendingUp,
//       description: 'Peak hour & incentives'
//     },
//   ];

//   if (!user) return null;

//   return (
//     <DashboardLayout>
//       <div className="space-y-6">
//         {/* Header */}
//         <div>
//           <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
//             Earnings
//           </h1>
//           <p className="text-muted-foreground mt-1">
//             Track your income and payment history
//           </p>
//         </div>

//         {/* Stats Grid */}
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//           {statCards.map((stat, index) => (
//             <div
//               key={index}
//               className="border border-border/50 rounded-xl p-6 animate-fade-in"
//               style={{ animationDelay: `${index * 100}ms` }}
//             >
//               <div className="flex items-start justify-between">
//                 <div>
//                   <p className="text-sm text-muted-foreground">
//                     {stat.title}
//                   </p>

//                   <p className="text-2xl lg:text-3xl font-bold mt-1 flex items-center">
//                     <IndianRupee className="w-5 h-5 lg:w-6 lg:h-6" />
//                     {stat.value}
//                   </p>

//                   {stat.trend && (
//                     <div
//                       className={cn(
//                         'flex items-center gap-1 mt-2 text-sm',
//                         stat.trendUp === true
//                           ? 'text-status-completed'
//                           : stat.trendUp === false
//                           ? 'text-status-cancelled'
//                           : 'text-muted-foreground'
//                       )}
//                     >
//                       {stat.trendUp === true && <ArrowUpRight className="w-4 h-4" />}
//                       {stat.trendUp === false && <ArrowDownRight className="w-4 h-4" />}
//                       {stat.trendUp === null && <Clock className="w-4 h-4" />}
//                       <span>{stat.trend}</span>
//                     </div>
//                   )}
//                 </div>

//                 <div
//                   className={cn(
//                     'w-10 h-10 rounded-xl flex items-center justify-center',
//                     stat.bgColor
//                   )}
//                 >
//                   <stat.icon className={cn('w-5 h-5', stat.color)} />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Bonus Cards */}
//         <div className="grid grid-cols-2 gap-4">
//           {bonusCards.map((card, index) => (
//             <div
//               key={index}
//               className="border border-border/50 rounded-xl gradient-accent text-primary-foreground p-6"
//             >
//               <div className="flex items-center gap-3">
//                 <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
//                   <card.icon className="w-6 h-6" />
//                 </div>

//                 <div>
//                   <p className="text-sm opacity-80">{card.title}</p>
//                   <p className="text-2xl font-bold flex items-center">
//                     <IndianRupee className="w-5 h-5" />
//                     {card.value}
//                   </p>
//                   <p className="text-xs opacity-70">{card.description}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Earnings Chart */}
//         <div className="border border-border/50 rounded-xl">
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border-b border-border">
//             <h2 className="text-lg font-semibold">Earnings Overview</h2>

//             <div className="flex border border-border rounded-lg overflow-hidden">
//               <button
//                 onClick={() => setTimeRange('week')}
//                 className={cn(
//                   'px-3 py-1.5 text-sm transition',
//                   timeRange === 'week'
//                     ? 'bg-muted text-foreground'
//                     : 'text-muted-foreground hover:bg-muted/50'
//                 )}
//               >
//                 This Week
//               </button>
//               <button
//                 onClick={() => setTimeRange('month')}
//                 className={cn(
//                   'px-3 py-1.5 text-sm transition',
//                   timeRange === 'month'
//                     ? 'bg-muted text-foreground'
//                     : 'text-muted-foreground hover:bg-muted/50'
//                 )}
//               >
//                 This Month
//               </button>
//             </div>
//           </div>

//           <div className="p-4 h-[300px]">
//             <ResponsiveContainer width="100%" height="100%">
//               <AreaChart data={chartData}>
//                 <defs>
//                   <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
//                     <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
//                     <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
//                   </linearGradient>
//                 </defs>

//                 <XAxis
//                   dataKey="date"
//                   tickFormatter={formatChartDate}
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
//                 />

//                 <YAxis
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
//                   tickFormatter={(value) => `₹${value}`}
//                 />

//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: 'hsl(var(--card))',
//                     border: '1px solid hsl(var(--border))',
//                     borderRadius: '8px',
//                   }}
//                   formatter={(value: number) => [`₹${value}`, 'Earnings']}
//                   labelFormatter={formatChartDate}
//                 />

//                 <Area
//                   type="monotone"
//                   dataKey="earnings"
//                   stroke="hsl(var(--primary))"
//                   strokeWidth={2}
//                   fill="url(#colorEarnings)"
//                 />
//               </AreaChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Deliveries Chart */}
//         <div className="border border-border/50 rounded-xl">
//           <div className="p-4 border-b border-border">
//             <h2 className="text-lg font-semibold">Daily Deliveries</h2>
//           </div>

//           <div className="p-4 h-[200px]">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={chartData}>
//                 <XAxis
//                   dataKey="date"
//                   tickFormatter={formatChartDate}
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
//                 />

//                 <YAxis
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
//                 />

//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: 'hsl(var(--card))',
//                     border: '1px solid hsl(var(--border))',
//                     borderRadius: '8px',
//                   }}
//                   formatter={(value: number) => [value, 'Deliveries']}
//                   labelFormatter={formatChartDate}
//                 />

//                 <Bar
//                   dataKey="deliveries"
//                   fill="hsl(var(--accent))"
//                   radius={[4, 4, 0, 0]}
//                 />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Recent Transactions */}
//         <div className="border border-border/50 rounded-xl">
//           <div className="p-4 border-b border-border">
//             <h2 className="text-lg font-semibold">Recent Transactions</h2>
//           </div>

//           <div className="p-4 space-y-3">
//             {earnings.slice(0, 10).map((earning) => (
//               <div
//                 key={earning.id}
//                 className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
//               >
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
//                     <IndianRupee className="w-5 h-5 text-primary" />
//                   </div>

//                   <div>
//                     <p className="font-medium">{earning.orderNumber}</p>
//                     <p className="text-sm text-muted-foreground">
//                       {formatDate(earning.date)}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="text-right">
//                   <p className="font-bold text-status-completed">
//                     +₹{earning.total}
//                   </p>

//                   <div className="flex gap-1 justify-end mt-1">
//                     {earning.tip > 0 && (
//                       <span className="px-2 py-0.5 text-xs border rounded-md">
//                         +₹{earning.tip} tip
//                       </span>
//                     )}

//                     {earning.bonus > 0 && (
//                       <span className="px-2 py-0.5 text-xs border rounded-md bg-accent/10 text-accent border-accent/30">
//                         +₹{earning.bonus} bonus
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default Earnings;
