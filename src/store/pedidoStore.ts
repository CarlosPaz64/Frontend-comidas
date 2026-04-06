// src/store/pedidoStore.ts
import { create } from "zustand";
import type { Pedido } from "../domain/entities/Pedido";
import { PedidoRepository } from "../infrastructure/repositories/PedidoRepository";

const repo = new PedidoRepository();

interface PedidoState {
  pedidos: Pedido[];
  cargando: boolean;
  fechaActual: string;     
  cargarPedidos: () => Promise<void>;
  cargarPedidosPorFecha: (fecha: string) => Promise<void>;
}

export const usePedidoStore = create<PedidoState>((set) => ({
  pedidos: [],
  cargando: false,
  fechaActual: new Date().toISOString().split("T")[0], // ← nuevo estado para la fecha seleccionada

  cargarPedidos: async () => {
    set({ cargando: true });
    const pedidos = await repo.obtenerPedidosHoy();
    set({ pedidos, cargando: false });
  },

  cargarPedidosPorFecha: async (fecha: string) => {
    set({ cargando: true, fechaActual: fecha });
    const pedidos = await repo.obtenerPedidosPorFecha(fecha);
    set({ pedidos, cargando: false });
  },
}));