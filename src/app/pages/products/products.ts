import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { productService } from '../../service/product.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, HttpClientModule,RouterModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {
    @Input() limit: number | null = null;

  products: any[] = [];
    displayProducts: any[] = [];   

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (res) => {
        this.products = res.data || [];
         // 🔥 LIMIT LOGIC
        this.displayProducts = this.limit
          ? this.products.slice(0, this.limit)
          : this.products;
      },
      error: (err) => {
        console.error('PRODUCT API ERROR:', err);
      }
    });
  }

  constructor(private productService: productService) {}
}
