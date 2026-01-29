import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { productService } from '../../service/product.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {

  products: any[] = [];
  baseUrl = environment.API_BASE_URL;

  constructor(private productService: productService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (res) => {
        console.log('PRODUCT API RESPONSE:', res);
        this.products = res.data;
      },
      error: (err) => {
        console.error('PRODUCT API ERROR:', err);
      }
    });
  }
}
