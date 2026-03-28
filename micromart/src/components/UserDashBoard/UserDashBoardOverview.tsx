import { useNavigate,useParams } from "react-router-dom";
import type { UserDashboard } from "../../types/UserDashBoard";

interface DashboardProps {
    data: UserDashboard | null;
    loading?: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ data, loading = false }) => {

    const navigate = useNavigate();
     const { phoneNumber } = useParams<{ phoneNumber: string }>();


    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <p className="text-[#3674B5] font-medium">
                    Loading dashboard...
                </p>
            </div>
        );
    }
    console.log("🚀 Dashboard Data:", data?.recentOrder);

    return (
        <div className="space-y-8">

            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-[#3674B5] to-[#578FCA] text-white rounded-xl p-6 shadow-sm">
                <h1 className="text-2xl font-bold mb-1">
                    Welcome back{data?.name ? `, ${data.name}` : ""} 👋
                </h1>
                <p className="text-blue-100">
                    Here's what's happening with your account today.
                </p>
            </div>



            {/* Recent Orders */}
            <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                <div className="p-4 border-b border-[#3674B5]/10">
                    <h2 className="text-lg font-semibold text-[#3674B5]">
                        Recent Orders
                    </h2>
                </div>

                <div className="p-4 space-y-4">
                    {data?.recentOrder && data.recentOrder.length > 0 ? (
                        data.recentOrder.map((order, index) => (
                            <div
                                key={index}
                                className="p-4 bg-[#F5F0CD] rounded-lg space-y-3"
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
                                        <span>
                                            💳 {order.paymentMethod}
                                        </span>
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
                        <div className="text-center p-6 bg-gray-100 rounded-lg">
                            <p className="text-gray-600 text-lg">
                                🛒 You haven’t placed any orders yet!
                            </p>
                            <button className="mt-4 px-4 py-2 bg-[#3674B5] text-white rounded-lg hover:bg-[#2d5a96] transition">
                                Browse Products
                            </button>
                        </div>
                    )}

                    <button className="w-full mt-4 bg-[#578FCA] hover:bg-[#3674B5] text-white py-2 px-4 rounded-lg transition">
                        View All Orders
                    </button>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Update Profile */}
                <div className="bg-gradient-to-br from-[#FADA7A] to-[#F5F0CD] rounded-xl p-6 border shadow-sm">
                    <h3 className="text-lg font-semibold text-[#3674B5] mb-2">
                        Update Profile
                    </h3>
                    <p className="text-gray-700 mb-4">
                        Keep your personal information up to date
                    </p>
                    <button
                     className="border border-[#3674B5] text-[#3674B5] hover:bg-[#3674B5] hover:text-white py-2 px-4 rounded-lg transition"
                     onClick={() => navigate(`/dashboard/${phoneNumber}/personal-info`)}
                     >
                        Update Now
                    </button>
                </div>

                {/* Wishlist */}
                <div className="bg-gradient-to-br from-[#578FCA] to-[#3674B5] text-white rounded-xl p-6 shadow-sm">
                    <h3 className="text-lg font-semibold mb-2">
                        Explore Wishlist
                    </h3>
                    <p className="text-blue-100 mb-4">
                        Check out items you've saved for later
                    </p>
                    <button className="border border-white text-white hover:bg-white hover:text-[#578FCA] py-2 px-4 rounded-lg transition">
                        View Wishlist
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
