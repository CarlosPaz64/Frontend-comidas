// src/hooks/useAppStatusPolling.ts
// Hook que hace polling al backend y notifica el observer
import { useEffect } from "react";
import { useAppStatusStore } from "../store/appStatusStore";

const INTERVAL_MS = 5000; // cada 5 segundos

export function useAppStatusPolling() {
  const { fetchEstado } = useAppStatusStore();

  useEffect(() => {
    fetchEstado(); // fetch inmediato al montar
    const id = setInterval(fetchEstado, INTERVAL_MS);
    return () => clearInterval(id); // cleanup al desmontar
  }, []);
}