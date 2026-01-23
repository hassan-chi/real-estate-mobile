import { create } from 'zustand';
import { QueryClient } from '@tanstack/query-core';
import { User } from '@/lib/feature/User/types/auth';

interface States {
  isAuthLoading: boolean;
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  queryClient: QueryClient | null;
}

interface Actions {
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setUser: (user: User | null) => void;
  setIsAuthLoading: (isAuthLoading: boolean) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
  setQueryClient: (queryClient: QueryClient) => void;
}

const useAuth = create<States & Actions>((set) => ({
  isAuthenticated: false,
  user: null,
  isAuthLoading: true,
  token: null,
  queryClient: null,
  setIsAuthenticated: (isAuthenticated: boolean) => set({ isAuthenticated }),
  setUser: (user) => set({ user }),
  setIsAuthLoading: (isAuthLoading: boolean) => set({ isAuthLoading }),
  setToken: (token) => set({ token }),
  logout: () => {
    set((state) => {
      state.queryClient?.clear();
      return { isAuthenticated: false, user: null, token: null };
    });
  },
  setQueryClient: (queryClient) => set({ queryClient }),
}));

export default useAuth;
