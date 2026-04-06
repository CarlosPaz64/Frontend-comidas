// src/domain/observers/AppStatusSubject.ts
import type { IAppStatusObserver } from "./IAppStatusObserver";

class AppStatusSubject {
  private observers: Set<IAppStatusObserver> = new Set();
  private bloqueado: boolean = false;

  subscribe(observer: IAppStatusObserver): () => void {
    this.observers.add(observer);
    observer.onStatusChange(this.bloqueado); // notifica estado actual al suscribirse
    return () => this.observers.delete(observer);
  }

  notify(bloqueado: boolean) {
    this.bloqueado = bloqueado;
    this.observers.forEach((obs) => obs.onStatusChange(bloqueado));
  }

  getStatus(): boolean {
    return this.bloqueado;
  }
}

export const appStatusSubject = new AppStatusSubject();