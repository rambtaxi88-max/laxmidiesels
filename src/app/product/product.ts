import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',  standalone: true,
})
export class Product { scrollToProductView(): void {
    document.getElementById('product-view')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }}
