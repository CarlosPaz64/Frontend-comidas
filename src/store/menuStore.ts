// src/store/menuStore.ts
import { create } from "zustand";
import { MenuRepository } from "../infrastructure/repositories/MenuRepository";
import type { MenuSemanal } from "../infrastructure/repositories/MenuRepository";

const repo = new MenuRepository();

interface MenuState {
  menu: MenuSemanal | null;
  cargando: boolean;
  guardando: boolean;
  error: string | null;
  fetchMenu: () => Promise<void>;                          // ← sin token
  guardarMenu: (menu: MenuSemanal) => Promise<void>;       // ← sin token
  eliminarMenu: (id: number) => Promise<void>;             // ← sin token
}

export const useMenuStore = create<MenuState>((set, get) => ({
  menu: null,
  cargando: false,
  guardando: false,
  error: null,

  fetchMenu: async () => {
    set({ cargando: true, error: null });
    try {
      const data = await repo.obtenerActual();
      set({ menu: data });
    } catch {
      set({ error: "No se pudo cargar el menú" });
    } finally {
      set({ cargando: false });
    }
  },

  guardarMenu: async (menu) => {
    set({ guardando: true, error: null });
    try {
      if (get().menu?.id) {
        await repo.actualizar(get().menu!.id!, menu);
      } else {
        await repo.crear(menu);
      }
      await get().fetchMenu(); // recarga para reflejar el estado real
    } catch {
      set({ error: "No se pudo guardar el menú" });
    } finally {
      set({ guardando: false });
    }
  },

  eliminarMenu: async (id) => {
    set({ guardando: true, error: null });
    try {
      await repo.eliminar(id);
      set({ menu: null });
    } catch {
      set({ error: "No se pudo eliminar el menú" });
    } finally {
      set({ guardando: false });
    }
  },
}));