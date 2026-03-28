import { useEffect } from "react";
import { Routes, Route, NavLink, useParams, useNavigate } from "react-router-dom";
import Index from "../../pages/shopkeeperDashBoard/dashboard";
import SellerInfo from "./PersonalInfo";
import ShopInfo from "../../pages/shopkeeperDashBoard/ShopInfo";
import Products from "../../pages/shopkeeperDashBoard/Products";
import Orders from "../../pages/shopkeeperDashBoard/Orders";
import Analytics from "../../pages/shopkeeperDashBoard/Analytics";
import Settings from "../../pages/shopkeeperDashBoard/Settings";
import { Bell } from "lucide-react";
import { checkLogin } from "../../auth/checkLogin";
import AddProductPage from "./ProductAddPage";
import SaleForm from "./SalesForm";

const DashboardLayout = () => {
  const { sellerPhoneNumber } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!sellerPhoneNumber) {
      navigate("/login");
      return;
    }

    const verify = async () => {
      const valid = await checkLogin(sellerPhoneNumber);
      if (!valid) navigate("/login");
    };

    verify();
  }, [sellerPhoneNumber, navigate]);

  const base = sellerPhoneNumber
    ? `/shopkeeper-dashboard/${sellerPhoneNumber}`
    : "/shopkeeper-dashboard";

  const navItems = [
    { label: "Dashboard", to: `${base}` },
    { label: "Personal Info", to: `${base}/personal-info` },
    { label: "Products", to: `${base}/products` },
    { label: "Sales", to: `${base}/sales` },
    { label: "Orders", to: `${base}/orders` },
    { label: "Analytics", to: `${base}/analytics` },
    { label: "Settings", to: `${base}/settings` },
    { label: "Add Product", to: `${base}/products/add` },
  ];

  return (
    <div className="min-h-screen flex bg-[#F5F0CD]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#3674B5] text-white flex flex-col shadow-lg">
        <div className="h-16 flex items-center justify-center border-b border-white/20 text-lg font-semibold tracking-wide">
          Shop Admin
        </div>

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
                    : "text-white/90 hover:bg-[#578FCA]/70"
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
            Shop Dashboard
          </h1>

          <div className="flex items-center gap-4">
            <button className="p-2 rounded-md hover:bg-[#FADA7A]/40 transition">
              <Bell className="h-5 w-5 text-[#3674B5]" />
            </button>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#FADA7A] flex items-center justify-center text-[#3674B5] font-semibold">
                J
              </div>
              <span className="text-sm font-medium text-[#1E293B]">
                John Doe
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          <div className="bg-white rounded-xl shadow-sm p-6 min-h-full">
            <Routes>
              <Route index element={<Index />} />
              <Route path="personal-info" element={<SellerInfo />} />
              <Route path="products" element={<Products />} />
              <Route path="orders" element={<Orders />} />
              <Route path="sales" element={<SaleForm />} />
              <Route path="add" element={<AddProductPage/>} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
              <Route path="products/add" element={<AddProductPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
