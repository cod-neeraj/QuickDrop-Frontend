import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Bike, LayoutDashboard, Package, IndianRupee, 
  User as UserIcon, LogOut, Menu, X, Bell
} from 'lucide-react';
import { cn } from '../lib/utils';

interface DashboardLayoutProps {
  children: ReactNode;
}

type LayoutUser = {
  name: string;
  email: string;
  profilePhoto: string | null;
};

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/orders', label: 'Orders', icon: Package },
  { href: '/earnings', label: 'Earnings', icon: IndianRupee },
  { href: '/profile', label: 'Profile', icon: UserIcon },
];

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [isAuthed, setIsAuthed] = useState(false);
  const [user, setUser] = useState<LayoutUser | null>(null);

  /* -------------------- AUTH GUARD -------------------- */

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch('http://localhost:1234/deliver/me', {
          method: 'GET',
          credentials: 'include',
        });

        if (!response.ok) {
          navigate('/auth');
          return;
        }

        const text = await response.text();

        if (text !== 'true') {
          navigate('/auth');
          return;
        }

        // Auth OK → set layout user (mock for now)
        setIsAuthed(true);
        setUser({
          name: 'Rahul Sharma',
          email: 'rahul@demo.com',
          profilePhoto: null,
        });
        setLoading(false);

      } catch (err) {
        navigate('/auth');
      }
    };

    checkSession();
  }, [navigate]);

  /* -------------------- LOGOUT -------------------- */

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:1234/deliver/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch {}

    navigate('/auth');
  };

  /* -------------------- BLOCK RENDER UNTIL AUTH -------------------- */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Checking session...</p>
      </div>
    );
  }

  if (!isAuthed || !user) {
    // Redirect already triggered
    return null;
  }

  /* -------------------- UI -------------------- */

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-card border-b border-border z-50 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md hover:bg-muted transition"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Bike className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold">DeliverEase</span>
          </div>
        </div>

        <button
          className="p-2 rounded-md hover:bg-muted transition"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-50 transform transition-transform duration-300',
          'lg:translate-x-0',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Bike className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">DeliverEase</span>
          </div>
        </div>

        <nav className="px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
                  isActive
                    ? 'gradient-primary text-primary-foreground shadow-lg'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
              {user.profilePhoto ? (
                <img
                  src={user.profilePhoto}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserIcon className="w-5 h-5 text-muted-foreground" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="
              w-full mt-2 flex items-center justify-start gap-2
              px-3 py-2 rounded-md text-sm
              text-muted-foreground
              hover:text-destructive hover:bg-muted
              transition
            "
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={cn(
          'min-h-screen transition-all duration-300',
          'pt-16 lg:pt-0 lg:pl-64'
        )}
      >
        <div className="p-4 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
