export interface UserDashboard {
  name: string;
  phoneNumber: string;
  recentOrder: Order[];
}

export interface Order {
  orderId: string;
  orderStatus: string;
  paymentMethod: string;
  paymentStatus:string;
  userAddress:string;
  orderDate:string;
  totalAmount:string;
}
