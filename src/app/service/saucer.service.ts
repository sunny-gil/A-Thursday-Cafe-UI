import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SaucerService {

  
    private apiUrl = `${environment.API_BASE_URL}/api/saucers`;

  constructor(private http: HttpClient) {}

  getSaucerItems() {
    return this.http.get<any>(this.apiUrl);
  }
}
