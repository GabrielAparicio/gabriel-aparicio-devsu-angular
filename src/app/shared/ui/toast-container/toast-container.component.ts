import { Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast-service';
import { ToastComponent } from '../toast/toast.component';

@Component({
  selector: 'app-toast-container',
  imports: [ToastComponent],
  templateUrl: './toast-container.component.html',
  styleUrl: './toast-container.component.css',
})
export class ToastContainerComponent {
  protected readonly toastService = inject(ToastService);

  removeToast(id: string): void {
    this.toastService.remove(id);
  }
}
