import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { User, Heart, List, Settings, ChevronLeft, ChevronRight } from "lucide-react";

const navigationItems = [
  { title: "Dashboard", url: "/dashboard", icon: User },
  { title: "Personal Info", url: "/personal-info", icon: User },
  { title: "Addresses", url: "/addresses", icon: List },
  { title: "Orders", url: "/orders", icon: List },
  { title: "Wishlist", url: "/wishlist", icon: Heart },
  { title: "Settings", url: "/settings", icon: Settings },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0CD] to-white flex w-full">
      {/* Sidebar */}
      <div className={`bg-[#3674B5] text-white transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-64'} relative`}>
        {/* Toggle Button */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="absolute -right-3 top-6 bg-white text-[#3674B5] hover:bg-gray-100 rounded-full p-1 h-6 w-6 z-10 shadow-md flex items-center justify-center"
        >
          {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        <div className="p-6">
          {/* User Profile Section */}
          <div className={`mb-8 ${sidebarCollapsed ? 'text-center' : ''}`}>
            <div className={`rounded-full overflow-hidden border-4 border-[#FADA7A] bg-[#F5F0CD] ${sidebarCollapsed ? 'h-8 w-8 mx-auto' : 'h-16 w-16'} mb-3`}>
              <img
                src="/placeholder.svg"
                alt="User"
                className="w-full h-full object-cover"
              />
            </div>

            {!sidebarCollapsed && (
              <div>
                <h3 className="font-semibold text-lg text-[#FADA7A] mb-1">John Doe</h3>
                <p className="text-sm text-blue-200 mb-2">john.doe@email.com</p>
                <div className="bg-[#578FCA] rounded-full px-3 py-1 text-xs font-medium inline-block">
                  Premium Member
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <NavLink
                key={item.title}
                to={item.url}
                className={`flex items-center px-3 py-2 rounded-lg transition-all duration-200 hover:bg-[#578FCA] group ${
                  isActive(item.url) ? 'bg-[#FADA7A] text-[#3674B5] font-medium' : ''
                }`}
              >
                <item.icon size={20} className={`${sidebarCollapsed ? 'mx-auto' : 'mr-3'} flex-shrink-0`} />
                {!sidebarCollapsed && (
                  <span className="transition-opacity duration-200">{item.title}</span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
