import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ToastContainerComponent, ButtonComponent } from './shared/ui';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastContainerComponent, ButtonComponent],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  readonly router = inject(Router);

  goToProductsPage() {
    this.router.navigate(['/products']);
  }
}
