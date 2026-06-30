import { Injectable, signal } from '@angular/core';
import { Toast } from '../../shared/ui';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  readonly toasts = signal<Toast[]>([]);

  success(message: string) {
    this.show({
      type: 'success',
      message,
    });
  }

  error(message: string) {
    this.show({
      type: 'error',
      message,
    });
  }

  private show(toast: Omit<Toast, 'id'>) {
    const id = crypto.randomUUID();

    this.toasts.update((current) => [
      ...current,
      {
        ...toast,
        id,
      },
    ]);

    setTimeout(() => {
      this.remove(id);
    }, 5000);
  }

  remove(id: string) {
    this.toasts.update((current) => current.filter((t) => t.id !== id));
  }
}
