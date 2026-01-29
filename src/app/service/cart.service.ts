import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

/* ✅ CartItem INTERFACE (IMPORTANT) */
export interface CartItem {
  id: number;        // cart table id
  item_id: number;  // saucer/source item id
  name: string;
  price: number;
  image: string;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {

  private API_URL = `${environment.API_BASE_URL}/api/cart`;

  constructor(private http: HttpClient) {}

  /* ➕ ADD TO CART */
addToCart(item: any) {
  return this.http.post(`${this.API_URL}`, {
    itemId: item.id,
    name: item.name,
    price: item.price,
    image: item.image
  });
}


  /* 📦 GET CART ITEMS */
  getCart(userId: number): Observable<any> {
    return this.http.get(`${this.API_URL}/${userId}`);
  }

  /* 🔁 UPDATE QUANTITY */
  updateQty(cartId: number, quantity: number): Observable<any> {
    return this.http.put(`${this.API_URL}/${cartId}`, { quantity });
  }

   getCartItems() {
    return this.http.get<any>(`${this.API_URL}`);
  }
}
