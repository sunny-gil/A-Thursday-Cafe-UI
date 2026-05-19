import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BannerService {
  // 👇 Ye URL browser me tumne test kiya hai
  private apiUrl = `${environment.API_BASE_URL}/banner`;

  constructor(private http: HttpClient) {}

  // 👇 ARRAY return karega (multiple banners)
  getActiveBanners(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
