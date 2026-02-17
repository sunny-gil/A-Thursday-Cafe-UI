import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SaucerService } from '../../service/saucer.service';
import { CartService } from '../../service/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-source',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './source.html',
  styleUrls: ['./source.css'],
})
export class SourceComponent implements OnInit {
  products: any[] = [];
  selectedIndex: number | null = null;
  quantities: number[] = [];

  constructor(
    private saucerService: SaucerService,
    private cartService: CartService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.saucerService.getSaucerItems().subscribe((res) => {
      this.products = res.data || [];
      this.quantities = this.products.map(() => 1);
    });
  }

  selectItem(index: number) {
    this.selectedIndex = this.selectedIndex === index ? null : index;
  }

  increaseQty(i: number) {
    this.quantities[i]++;
  }

  decreaseQty(i: number) {
    if (this.quantities[i] > 1) {
      this.quantities[i]--;
    }
  }

  addToCart(item: any, index: number, event: Event) {
    event.stopPropagation();

    const token = localStorage.getItem('token');
    alert(token);

    if (!token) {
      alert('Please login first');
      this.router.navigate(['/login']);
      return;
    }

    const cartData = {
      saucerId: item.id, // ✅ IMPORTANT CHANGE
      quantity: this.quantities[index],
    };

    this.cartService.addToCart(cartData).subscribe({
      next: () => {
        alert('Item added successfully');
        this.selectedIndex = null;
      },
      error: (err) => console.error(err),
    });
  }
}
