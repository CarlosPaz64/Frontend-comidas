// src/infrastructure/repositories/AdminRepository.ts
const API = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export class AdminRepository {

  async actualizarPin(pinNuevo: string): Promise<void> {
    const res = await fetch(`${API}/admin/pin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pinNuevo }),
    });
    if (!res.ok) throw new Error("No se pudo actualizar el PIN");
  }

  async generarPinPrueba(): Promise<void> {
    const res = await fetch(`${API}/admin/pin/generar`, {
      method: "POST",
    });
    if (!res.ok) throw new Error("Error al generar PIN");
  }
}