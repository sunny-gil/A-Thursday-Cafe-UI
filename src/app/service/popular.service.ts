import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PopularService {

  private apiUrl = `${environment.API_BASE_URL}/product/popular`;

  // 🔥 NEW: cache observable
  private popularCache$!: Observable<any>;

  constructor(private http: HttpClient) {}

  getPopular(): Observable<any> {

    // 🔥 NEW: agar cache already hai to wahi return
    if (!this.popularCache$) {
      this.popularCache$ = this.http.get<any>(this.apiUrl).pipe(
        shareReplay(1) // ✅ cache last response
      );
    }

    return this.popularCache$; // ❌ OLD behaviour same
  }

  // 🔥 OPTIONAL (future use)
  clearPopularCache() {
    this.popularCache$ = undefined as any;
  }
}
