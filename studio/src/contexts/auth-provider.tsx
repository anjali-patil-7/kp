"use client";

import React, { createContext, useState, useEffect, useMemo } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { User, UserRole } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  loading: boolean;
  hasRole: (role: UserRole | UserRole[]) => boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// MOCK USER for development without Firebase
const MOCK_USER: User = {
  id: 'mock-user-123',
  name: 'Demo User',
  email: 'demo@apexai.com',
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mock',
  role: 'super_admin',
  status: 'Active',
  mfaEnabled: false,
  lastActive: new Date().toISOString(),
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(MOCK_USER); // Always logged in
  const [loading, setLoading] = useState(false); // Never loading
  const router = useRouter();

  // No redirect logic needed - allow access to everything

  const login = async (email: string, password?: string) => {
    // Mock login
    setUser(MOCK_USER);
    router.push('/dashboard');
  };

  const loginWithGoogle = async () => {
    // Mock Google login
    setUser(MOCK_USER);
    router.push('/dashboard');
  };

  const logout = async () => {
    // Mock logout
    setUser(null);
    router.push('/login');
  };

  const hasRole = (role: UserRole | UserRole[]) => {
    // Universal access as requested: "give access to all"
    return true;
  };

  const value = useMemo(() => ({ user, login, loginWithGoogle, logout, loading, hasRole }), [user, loading]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="w-[300px] space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
