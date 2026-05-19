import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../service/cart.service';
import { Router } from '@angular/router';
declare var Razorpay: any;

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  loading = false;
  showPaymentModal = false;
  customer: any = {};

  constructor(
    private cartService: CartService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    const token = localStorage.getItem('token');

    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    this.loading = true;

    this.cartService.getCart().subscribe({
      next: (res) => {
        this.cartItems = res.data || [];
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;

        if (err.status === 401) {
          this.router.navigate(['/login']);
        }
      },
    });
  }

  increaseQty(item: any) {
    this.updateQty(item, item.quantity + 1);
  }

  decreaseQty(item: any) {
    if (item.quantity > 1) {
      this.updateQty(item, item.quantity - 1);
    }
  }

  updateQty(item: any, quantity: number) {
    this.cartService.updateQty(item.id, quantity).subscribe({
      next: () => {
        item.quantity = quantity;
      },
      error: (err) => console.error(err),
    });
  }

  removeItem(item: any) {
    this.cartService.removeItem(item.id).subscribe({
      next: () => {
        this.cartItems = this.cartItems.filter((i) => i.id !== item.id);
      },
      error: (err) => console.error(err),
    });
  }

  getTotal() {
    return this.cartItems.reduce((sum, item) => sum + Number(item.saucer_price) * item.quantity, 0);
  }

  proceedToCheckout() {
    const token = localStorage.getItem('token');

    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    const amount = this.getTotal();

    if (amount <= 0) {
      alert('Cart is empty');
      return;
    }

    this.cartService.createPaymentOrder({ amount }).subscribe({
      next: (res) => {
        const options = {
          key: res.key,
          amount: res.amount,
          currency: 'INR',
          name: 'Thursday Coffee',
          description: 'Coffee Cart Payment',
          order_id: res.orderId,
          handler: (response: any) => {
            this.verifyPayment(response);
          },
          theme: {
            color: '#8b4513',
          },
        };

        const rzp = new Razorpay(options);
        rzp.open();
      },
      error: (err) => console.error(err),
    });
  }
  verifyPayment(paymentData: any) {
    this.cartService.verifyPayment(paymentData).subscribe({
      next: () => {
        alert('Payment Successful ☕');
        this.cartItems = [];
        this.router.navigate(['/orders']);
      },
      error: (err) => {
        console.error(err);
        alert('Payment Verification Failed');
      },
    });
  }

  openPaymentModal() {
    const userData = localStorage.getItem('user');
    if (userData) {
      this.customer = JSON.parse(userData);
    }
    this.showPaymentModal = true;
    document.body.style.overflow = 'hidden';
  }
  closeModal() {
    this.showPaymentModal = false;
    document.body.style.overflow = 'auto';
  }

  openRazorpay() {
    const amount = Number(this.getTotal());

    this.cartService.createPaymentOrder({ amount }).subscribe({
      next: (res) => {
        const options = {
          key: res.key,
          amount: res.amount,
          currency: res.currency,
          name: 'Thursday Coffee',
          description: 'Coffee Cart Payment',
          order_id: res.orderId,

          handler: (response: any) => {
            this.verifyPayment(response);
          },

          prefill: {
            name: this.customer?.name,
            email: this.customer?.email,
            contact: this.customer?.phone,
          },

          method: {
            upi: true,
          },

          theme: {
            color: '#8b4513',
          },
        };

        const rzp = new Razorpay(options);
        rzp.open();
      },
    });
  }
}
