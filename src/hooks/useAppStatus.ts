// src/hooks/useAppStatus.ts
import { useEffect } from "react";
import { appStatusSubject } from "../domain/observers/AppStatusSubject";
import type { IAppStatusObserver } from "../domain/observers/IAppStatusObserver";

/**
 * Hook que suscribe el componente al patrón Observer de estado de la app.
 * Se llama onStatusChange cada vez que la app se bloquea o desbloquea.
 */
export function useAppStatus(onStatusChange: (bloqueado: boolean) => void) {
  useEffect(() => {
    const observer: IAppStatusObserver = { onStatusChange };
    const unsubscribe = appStatusSubject.subscribe(observer);
    return unsubscribe; // cleanup automático al desmontar
  }, [onStatusChange]);
}