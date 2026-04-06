// src/store/authStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  login: (pin: string) => Promise<boolean>;
  logout: () => void;
}

const API = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      isAuthenticated: false,

      login: async (pin: string) => {
        try {
          const res = await fetch(`${API}/admin/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ pin }),
          });
          if (!res.ok) return false;
          const data = await res.json();
          set({ token: data.token, isAuthenticated: true });
          return true;
        } catch {
          return false;
        }
      },

      logout: () => set({ token: null, isAuthenticated: false }),
    }),
    { name: "auth-storage" }
  )
);