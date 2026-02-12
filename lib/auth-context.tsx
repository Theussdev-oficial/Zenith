import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

export interface User {
  id: string | null;
  openId: string;
  name: string | null;
  email: string | null;
  loginMethod: string | null;
  lastSignedIn: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (user: User) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "@life_manager:user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuth = async () => {
    try {
      setIsLoading(true);
      
      // Try to get user from secure storage
      let storedUser: User | null = null;
      
      if (Platform.OS !== "web") {
        try {
          const stored = await SecureStore.getItemAsync(STORAGE_KEY);
          if (stored) {
            storedUser = JSON.parse(stored);
          }
        } catch (error) {
          console.warn("Failed to get user from SecureStore:", error);
        }
      }

      setUser(storedUser);
    } catch (error) {
      console.error("Error checking auth:", error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (userData: User) => {
    try {
      setUser(userData);
      
      // Store user in secure storage
      if (Platform.OS !== "web") {
        try {
          await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(userData));
        } catch (error) {
          console.warn("Failed to store user in SecureStore:", error);
        }
      }
    } catch (error) {
      console.error("Error during login:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      
      // Remove from secure storage
      if (Platform.OS !== "web") {
        try {
          await SecureStore.deleteItemAsync(STORAGE_KEY);
        } catch (error) {
          console.warn("Failed to delete user from SecureStore:", error);
        }
      }
    } catch (error) {
      console.error("Error during logout:", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
