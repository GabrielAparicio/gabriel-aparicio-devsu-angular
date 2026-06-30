import { Component } from '@angular/core';
import { SkeletonComponent } from '../../../../shared/ui';

@Component({
  selector: 'app-product-table-skeleton',
  imports: [SkeletonComponent],
  templateUrl: './product-table-skeleton.component.html',
  styleUrl: './product-table-skeleton.component.css',
})
export class ProductTableSkeletonComponent {}
