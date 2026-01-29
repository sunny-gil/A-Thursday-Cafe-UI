import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PopularService {


private apiUrl = `${environment.API_BASE_URL}/api/product/popular`;

  constructor(private http: HttpClient) {}

  getPopular(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}
