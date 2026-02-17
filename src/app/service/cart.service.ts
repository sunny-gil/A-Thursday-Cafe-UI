import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface CartItem {
  id: number;
  item_id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  addedAt?: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {

  private API_URL = `${environment.API_BASE_URL}/cart`;

  constructor(private http: HttpClient) {}

  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // ➕ ADD TO CART
  addToCart(data: { saucerId: number; quantity: number }) {
    return this.http.post(
      `${this.API_URL}`,
      data,
      { headers: this.getAuthHeaders() }
    );
  }

  // 📦 GET CART
  getCart() {
    return this.http.get<any>(
      `${this.API_URL}`,
      { headers: this.getAuthHeaders() }
    );
  }

  // 🔁 UPDATE QUANTITY
  updateQty(cartId: number, quantity: number) {
    return this.http.put(
      `${this.API_URL}/${cartId}`,
      { quantity },
      { headers: this.getAuthHeaders() }
    );
  }

  // ❌ REMOVE ITEM
  removeItem(cartId: number) {
    return this.http.delete(
      `${this.API_URL}/${cartId}`,
      { headers: this.getAuthHeaders() }
    );
  }


  // 🔹 CREATE ORDER
createPaymentOrder(data: { amount: number }) {

  const token = localStorage.getItem('token');

  return this.http.post<any>(
    `${environment.API_BASE_URL}/payment/create-order`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
}

// 🔹 VERIFY PAYMENT
verifyPayment(data: any) {

  const token = localStorage.getItem('token');

  return this.http.post(
    `${environment.API_BASE_URL}/payment/verify-payment`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
}

}
