// src/infrastructure/repositories/SolicitudRepository.ts
const API = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export interface Solicitud {
  id: number;
  idPedido: number;
  area: string;
  fecha: string;
  desayunosActuales: number;
  comidasActuales: number;
  nuevosDesayunos: number;
  nuevasComidas: number;
  creadoEn: string;
}

export class SolicitudRepository {
  async crear(data: {
    idPedido: number;
    nuevosDesayunos: number;
    nuevasComidas: number;
  }): Promise<void> {
    const res = await fetch(`${API}/solicitudes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Error al enviar solicitud');
  }

  async obtenerPendientes(): Promise<Solicitud[]> {
    const res = await fetch(`${API}/admin/solicitudes`);
    return res.json();
  }

  async aprobar(id: number): Promise<void> {
    const res = await fetch(`${API}/admin/solicitudes/${id}/aprobar`, {
      method: 'PATCH',
    });
    if (!res.ok) throw new Error('Error al aprobar');
  }

  async rechazar(id: number): Promise<void> {
    const res = await fetch(`${API}/admin/solicitudes/${id}/rechazar`, {
      method: 'PATCH',
    });
    if (!res.ok) throw new Error('Error al rechazar');
  }
}