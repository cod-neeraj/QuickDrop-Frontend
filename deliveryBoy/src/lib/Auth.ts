// Local storage based authentication system
// This can be replaced with a real backend later

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  createdAt: string;
  isOnboarded: boolean;
}

export interface DeliveryPartner extends User {
  // Personal Details
  dateOfBirth?: string;
  gender?: string;
  
  // Address
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  
  // Documents
  aadharNumber?: string;
  aadharImage?: string;
  panNumber?: string;
  panImage?: string;
  profilePhoto?: string;
  
  // Vehicle
  vehicleType?: string;
  vehicleNumber?: string;
  licenseNumber?: string;
  
  // Status
  documentStatus: 'pending' | 'verified' | 'rejected';
  isActive: boolean;
}

const USERS_KEY = 'delivery_users';
const CURRENT_USER_KEY = 'delivery_current_user';

export const generateId = () => Math.random().toString(36).substring(2, 15);

export const getUsers = (): DeliveryPartner[] => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const saveUsers = (users: DeliveryPartner[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getCurrentUser = (): DeliveryPartner | null => {
  const userId = localStorage.getItem(CURRENT_USER_KEY);
  if (!userId) return null;
  
  const users = getUsers();
  return users.find(u => u.id === userId) || null;
};

export const setCurrentUser = (userId: string | null) => {
  if (userId) {
    localStorage.setItem(CURRENT_USER_KEY, userId);
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

export const signUp = (email: string, password: string, name: string, phone: string): { success: boolean; error?: string; user?: DeliveryPartner } => {
  const users = getUsers();
  
  // Check if user exists
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: 'An account with this email already exists' };
  }
  
  const newUser: DeliveryPartner = {
    id: generateId(),
    email: email.toLowerCase(),
    name,
    phone,
    createdAt: new Date().toISOString(),
    isOnboarded: false,
    documentStatus: 'pending',
    isActive: false,
  };
  
  // Store password separately (in a real app, this would be hashed)
  const passwords = JSON.parse(localStorage.getItem('delivery_passwords') || '{}');
  passwords[newUser.id] = password;
  localStorage.setItem('delivery_passwords', JSON.stringify(passwords));
  
  users.push(newUser);
  saveUsers(users);
  setCurrentUser(newUser.id);
  
  return { success: true, user: newUser };
};

export const signIn = (email: string, password: string): { success: boolean; error?: string; user?: DeliveryPartner } => {
  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  
  if (!user) {
    return { success: false, error: 'No account found with this email' };
  }
  
  const passwords = JSON.parse(localStorage.getItem('delivery_passwords') || '{}');
  if (passwords[user.id] !== password) {
    return { success: false, error: 'Incorrect password' };
  }
  
  setCurrentUser(user.id);
  return { success: true, user };
};

export const signOut = () => {
  setCurrentUser(null);
};

export const updateUser = (userId: string, updates: Partial<DeliveryPartner>): DeliveryPartner | null => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === userId);
  
  if (index === -1) return null;
  
  users[index] = { ...users[index], ...updates };
  saveUsers(users);
  
  return users[index];
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};
