// src/hooks/usePedidoActivo.ts
import { useState, useEffect } from 'react';

const API = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

interface PedidoActivo {
  id: number;
  desayunos: number;
  comidas: number;
  estado: string;
}

export function usePedidoActivo(idUsuario: number | null, fecha: string | null) {
  const [pedido, setPedido] = useState<PedidoActivo | null>(null);

  useEffect(() => {
    // Solo busca si ambos valores están presentes
    if (!idUsuario || !fecha) {
      setPedido(null);
      return;
    }

    let cancelado = false;

    const fetchPedido = async () => {
      try {
        const res  = await fetch(
          `${API}/pedidos/hoy?idUsuario=${idUsuario}&fecha=${fecha}`
        );
        const data = await res.json();

        if (cancelado) return;
        setPedido(data?.id ? data : null);
      } catch {
        if (!cancelado) setPedido(null);
      }
    };

    fetchPedido();

    return () => {
      cancelado = true;
      setPedido(null);
    };
  }, [idUsuario, fecha]); // ← se re-ejecuta cuando cambia cualquiera de los dos

  return { pedido, setPedido };
}