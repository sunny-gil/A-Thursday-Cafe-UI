import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SaucerService } from '../../service/saucer.service';
import { CartService } from '../../service/cart.service';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';

@Component({
  selector: 'app-source',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './source.html',
  styleUrls: ['./source.css']
})
export class SourceComponent implements OnInit {

  products: any[] = [];
  selectedIndex: number | null = null;
  quantities: number[] = [];

  baseUrl = environment.API_BASE_URL;

  constructor(
    private saucerService: SaucerService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.saucerService.getSaucerItems().subscribe(res => {
      this.products = res.data;
      this.quantities = this.products.map(() => 1); // default qty = 1
    });
  }

  selectItem(index: number) {
    this.selectedIndex = index;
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

    const quantity = this.quantities[index];

    const formData = new FormData();
    formData.append('itemId', item.id);
    formData.append('name', item.name);
    formData.append('price', item.price);
    formData.append('quantity', quantity.toString());
    formData.append('image', item.image);

    this.cartService.addToCart(formData).subscribe({
      next: () => {
        this.router.navigate(['/cart']);
      },
      error: err => console.error(err)
    });
  }
}
