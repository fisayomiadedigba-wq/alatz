import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { api } from "../lib/api";

interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  zone: string;
  radiusKm: number;
  pushRadarEnabled: boolean;
  pushBoardEnabled: boolean;
  trustScore: number;
  reportsCount: number;
  helpfulVotes: number;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: { email?: string; phone?: string; password?: string; googleToken?: string }) => Promise<void>;
  register: (data: { email?: string; phone?: string; password?: string; name: string; zone: string; radiusKm: number }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on mount
    const checkAuth = async () => {
      try {
        const response = await api.getCurrentUser();
        if (response.data) {
          setUser(response.data);
        }
      } catch (error) {
        // User not authenticated, that's okay
        console.log("No active session");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials: { email?: string; phone?: string; password?: string; googleToken?: string }) => {
    const response = await api.login(credentials);
    if (response.data) {
      setUser(response.data.user);
    }
  };

  const register = async (data: { email?: string; phone?: string; password?: string; name: string; zone: string; radiusKm: number }) => {
    const response = await api.register(data);
    if (response.data) {
      // After registration, auto-login
      await login(data);
    }
  };

  const logout = () => {
    api.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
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
