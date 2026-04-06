/* Pedido contract */
import { api } from "../api/axiosClient";
import type { Pedido } from "../../domain/entities/Pedido";

export class PedidoRepository {

  private readonly API = "http://localhost:3000";

  async obtenerPedidosHoy(): Promise<Pedido[]> {
    const { data } = await api.get("/admin/pedidos/hoy");
    return data;
  }

  async descargarExcel(fecha?: string) {
  const f = fecha ?? new Date().toISOString().split("T")[0];
  window.open(`http://localhost:3000/admin/pedidos/hoy/excel?fecha=${f}`);
}

 async descargarPDF(fecha?: string) {
  const f = fecha ?? new Date().toISOString().split("T")[0];
  window.open(`http://localhost:3000/admin/pedidos/hoy/pdf?fecha=${f}`);
}

 async obtenerPedidosPorFecha(fecha: string): Promise<Pedido[]> {
  // fecha llega como "YYYY-MM-DD" desde el DateFilter
  const res = await fetch(`${this.API}/admin/pedidos?fecha=${fecha}`);
  if (!res.ok) throw new Error("Error al obtener pedidos");
  return res.json();
}

}