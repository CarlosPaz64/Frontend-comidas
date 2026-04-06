// src/store/solicitudStore.ts
import { create } from 'zustand';
import { SolicitudRepository } from '../infrastructure/repositories/SolicitudRepository';
import type { Solicitud } from '../infrastructure/repositories/SolicitudRepository';

const repo = new SolicitudRepository();

interface SolicitudState {
  solicitudes: Solicitud[];
  cargando: boolean;
  fetchSolicitudes: () => Promise<void>;
  aprobar: (id: number) => Promise<void>;
  rechazar: (id: number) => Promise<void>;
}

export const useSolicitudStore = create<SolicitudState>((set, get) => ({
  solicitudes: [],
  cargando: false,

  fetchSolicitudes: async () => {
    set({ cargando: true });
    try {
      const data = await repo.obtenerPendientes();
      set({ solicitudes: data });
    } finally {
      set({ cargando: false });
    }
  },

  aprobar: async (id) => {
    await repo.aprobar(id);
    // Remueve de la lista localmente
    set({ solicitudes: get().solicitudes.filter(s => s.id !== id) });
  },

  rechazar: async (id) => {
    await repo.rechazar(id);
    set({ solicitudes: get().solicitudes.filter(s => s.id !== id) });
  },
}));