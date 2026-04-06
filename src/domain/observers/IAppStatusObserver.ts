// src/domain/observers/IAppStatusObserver.ts
export interface IAppStatusObserver {
  onStatusChange(bloqueado: boolean): void;
}