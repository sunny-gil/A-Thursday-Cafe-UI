import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private API_URL = `${environment.API_BASE_URL}/user`;

  constructor(private http: HttpClient) {}

 private getHeaders() {
  const token = localStorage.getItem('token');

  if (!token) {
    console.error("No token found in localStorage");
  }

  return {
    headers: new HttpHeaders({
      Authorization: `Bearer ${token || ''}`
    })
  };
}

  /* ================= PROFILE ================= */
  getProfile(): Observable<any> {
    return this.http.get(`${this.API_URL}/profile`, this.getHeaders());
  }

    /* ================= ORDER FILTER ================= */
    getOrders(filter: 'day' | 'week' | 'month'): Observable<any> {
      return this.http.get(
        `${this.API_URL}/orders?filter=${filter}`,
        this.getHeaders()
      );
    }
}
