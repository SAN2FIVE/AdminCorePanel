import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';

export interface ToastInfo {
  header: string;
  body: string;
  delay?: number;
  color?: string; // 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark'
  autohide?: boolean;
  fade?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toastsSubject = new BehaviorSubject<ToastInfo[]>([]);
  toasts$ = this.toastsSubject.asObservable();

  show(header: string, body: string, options: Partial<ToastInfo> = {}) {
    this.add({ header, body, ...options });
  }

  add(toast: ToastInfo) {
    console.log('Adding toast:', toast);
    const currentToasts = this.toastsSubject.value;
    this.toastsSubject.next([...currentToasts, toast]);
  }

  remove(toast: ToastInfo) {
    console.log('Removing toast:', toast);
    const currentToasts = this.toastsSubject.value.filter(t => t !== toast);
    this.toastsSubject.next(currentToasts);
  }
}
