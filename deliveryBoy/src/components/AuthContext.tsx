import { createContext, useContext, useState, useEffect} from 'react';
import type {ReactNode } from 'react';
import { getCurrentUser, signIn, signUp, signOut, updateUser as updateUserData } from '../lib/Auth';
import type {DeliveryPartner} from '../lib/Auth';

interface AuthContextType {
  user: DeliveryPartner | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, name: string, phone: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (updates: Partial<DeliveryPartner>) => void;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<DeliveryPartner | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = () => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  };

  useEffect(() => {
    refreshUser();
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const result = signIn(email, password);
    if (result.success && result.user) {
      setUser(result.user);
    }
    return result;
  };

  const register = async (email: string, password: string, name: string, phone: string) => {
    const result = signUp(email, password, name, phone);
    if (result.success && result.user) {
      setUser(result.user);
    }
    return result;
  };

  const logout = () => {
    signOut();
    setUser(null);
  };

  const updateUser = (updates: Partial<DeliveryPartner>) => {
    if (user) {
      const updated = updateUserData(user.id, updates);
      if (updated) {
        setUser(updated);
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateUser, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};