// src/infrastructure/repositories/MenuRepository.ts
const API = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export interface MenuSemanal {
  id?: number;
  fechaInicio: string;
  lunesDesayuno: string;     lunesComida: string;
  martesDesayuno: string;    martesComida: string;
  miercolesDesayuno: string; miercolesComida: string;
  juevesDesayuno: string;    juevesComida: string;
  viernesDesayuno: string;   viernesComida: string;
  sabadoComida: string;
  domingoComida: string;
}

export class MenuRepository {

  async obtenerActual(): Promise<MenuSemanal | null> {
    const res = await fetch(`${API}/admin/menu/actual`);
    if (res.status === 404) return null;
    if (!res.ok) return null;
    return res.json();
  }

  async crear(menu: MenuSemanal): Promise<void> {
    const res = await fetch(`${API}/admin/menu`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(menu),
    });
    if (!res.ok) throw new Error("Error al crear menú");
  }

  async actualizar(id: number, menu: MenuSemanal): Promise<void> {
    const res = await fetch(`${API}/admin/menu/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(menu),
    });
    if (!res.ok) throw new Error("Error al actualizar menú");
  }

  async eliminar(id: number): Promise<void> {
    const res = await fetch(`${API}/admin/menu/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Error al eliminar menú");
  }
}