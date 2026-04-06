// src/store/appStatusStore.ts
import { create } from "zustand";
import { appStatusSubject } from "../domain/observers/AppStatusSubject";

interface AppStatusState {
  bloqueado: boolean;
  cargando: boolean;
  fetchEstado: () => Promise<void>;
  bloquear: () => Promise<void>;
  desbloquear: () => Promise<void>;
}

const API = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export const useAppStatusStore = create<AppStatusState>((set) => ({
  bloqueado: false,
  cargando: false,

  fetchEstado: async () => {
    try {
      const res  = await fetch(`${API}/admin/estado`);
      const data = await res.json();
      set({ bloqueado: data.bloqueado });
      appStatusSubject.notify(data.bloqueado);
    } catch { /* silencioso */ }
  },

  bloquear: async () => {
    set({ cargando: true });
    try {
      await fetch(`${API}/admin/bloquear`, { method: "POST" });
      set({ bloqueado: true });
      appStatusSubject.notify(true);
    } finally {
      set({ cargando: false });
    }
  },

  desbloquear: async () => {
    set({ cargando: true });
    try {
      await fetch(`${API}/admin/desbloquear`, { method: "POST" });
      set({ bloqueado: false });
      appStatusSubject.notify(false);
    } finally {
      set({ cargando: false });
    }
  },
}));