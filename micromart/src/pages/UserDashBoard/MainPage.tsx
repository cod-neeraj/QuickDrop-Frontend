import { Routes, Route, NavLink, useParams, useNavigate } from "react-router-dom";
import Index from "./dashBoard";
import PersonalInfo from "./personalInfo";
import Addresses from "./addresses";
import Orders from "./orders";
import OrderPage from "./OrderPage";
import Settings from "../../pages/shopkeeperDashBoard/Settings";
import Wishlist from "./wishlist";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import type { UserDashboard } from "../../types/UserDashBoard";

const DashboardLayoutUser = () => {
  const { phoneNumber } = useParams();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<UserDashboard | null>(null);
  const navigate = useNavigate();
   useEffect(() => {
      setLoading(true);
  
      fetch("http://localhost:9090/customer/getDashBoard", {
        method: "GET",
        credentials: "include",
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("🚀 DASHBOARD DATA:", data);
          setData(data.data || null);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching dashboard:", error);
          setLoading(false);
        });
    }, []);
    

  const base = phoneNumber
    ? `/dashboard/${phoneNumber}`
    : "/dashboard";

  const navItems = [
    { label: "Dashboard", to: `${base}` },
    { label: "Personal Info", to: `${base}/personal-info` },
    { label: "Address", to: `${base}/address` },
    { label: "Orders", to: `${base}/orders` },
    { label: "WishList", to: `${base}/wishlist` },
    { label: "Settings", to: `${base}/settings` },
  ];


  return (
    <div className="min-h-screen flex bg-[#F5F0CD]">

      {/* Sidebar */}
      <aside className="w-64 bg-[#3674B5] text-white flex flex-col shadow-lg">

        {/* Title */}
        <div className="h-16 flex items-center justify-center border-b border-white/20 text-lg font-semibold tracking-wide">
          User Dashboard
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `
                block rounded-lg px-4 py-2 text-sm transition-all
                ${
                  isActive
                    ? "bg-[#578FCA] font-semibold shadow-sm"
                    : "text-white/90 hover:bg-[#578FCA]/80"
                }
              `
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <header className="h-16 bg-white/90 backdrop-blur border-b border-[#3674B5]/20 flex items-center justify-between px-6">
          <h1 className="text-base font-semibold text-[#3674B5]">
          
          </h1>

          <div className="flex items-center gap-4">
            <button className="p-2 rounded-md hover:bg-[#FADA7A]/40 transition">
              <Bell className="h-5 w-5 text-[#3674B5]" />
            </button>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#FADA7A] flex items-center justify-center text-[#3674B5] font-semibold">
                {data?.name ? data.name.charAt(0).toUpperCase() : "U"}
              </div>
              <span className="text-sm font-medium text-[#1E293B]">
                {data?.name || "User"}
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          <div className="bg-white rounded-xl shadow-sm p-6 min-h-full border border-[#3674B5]/10">
            <Routes>
              <Route index element={<Index data={data} loading={loading} />} />
              <Route path="personal-info" element={<PersonalInfo />} />
              <Route path="address" element={<Addresses />} />
              <Route path="orders" element={<Orders />} />
              <Route path="orders/:orderId" element={<OrderPage />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="settings" element={<Settings />} />
            </Routes>
          </div>
        </main>

      </div>
    </div>
  );
};

export default DashboardLayoutUser;
