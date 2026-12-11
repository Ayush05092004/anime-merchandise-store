
import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";

// Define types for our users and auth context
interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "user";
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  adminLogin: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  addAdmin: (name: string, email: string, password: string) => void;
}

// Mock data for users
const mockUsers: User[] = [
  {
    id: "user1",
    email: "user@example.com",
    name: "Regular User",
    role: "user",
  },
  {
    id: "admin1",
    email: "admin@example.com",
    name: "Admin User",
    role: "admin",
  },
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    // Load users from localStorage if available
    const storedUsers = localStorage.getItem("bankai-box-users");
    return storedUsers ? JSON.parse(storedUsers) : mockUsers;
  });

  // Check for stored auth on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("bankai-box-auth");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Save users to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("bankai-box-users", JSON.stringify(allUsers));
  }, [allUsers]);

  const login = async (email: string, password: string): Promise<boolean> => {
    // In a real app, this would be an API call
    // For now, we'll just check against our mock data
    const foundUser = allUsers.find((u) => u.email === email.toLowerCase());
    
    // For demo, any password works if email matches
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("bankai-box-auth", JSON.stringify(foundUser));
      toast.success(`Welcome back, ${foundUser.name}!`);
      return true;
    }
    
    toast.error("Invalid email or password");
    return false;
  };

  const adminLogin = async (email: string, password: string): Promise<boolean> => {
    // In a real app, this would be an API call with better security
    const foundAdmin = allUsers.find(
      (u) => u.email === email.toLowerCase() && u.role === "admin"
    );
    
    // For demo, any password works if email matches and user is admin
    if (foundAdmin) {
      setUser(foundAdmin);
      localStorage.setItem("bankai-box-auth", JSON.stringify(foundAdmin));
      toast.success(`Welcome back, Admin ${foundAdmin.name}!`);
      return true;
    }
    
    toast.error("Invalid admin credentials");
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("bankai-box-auth");
    toast.info("You have been logged out");
  };

  const addAdmin = (name: string, email: string, password: string) => {
    // In a real app, this would be a secure API call
    // For our demo, we'll just add to our local state
    const newAdmin: User = {
      id: `admin${allUsers.length + 1}`,
      email: email.toLowerCase(),
      name,
      role: "admin",
    };
    
    setAllUsers((prev) => [...prev, newAdmin]);
    toast.success(`Admin ${name} has been added`);
  };

  const isAuthenticated = user !== null;
  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isAdmin,
        login,
        adminLogin,
        logout,
        addAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
