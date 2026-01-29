import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DashboardService {

   private API = `${environment.API_BASE_URL}/api/home`;

  constructor(private http: HttpClient) {}

  getHomeData() {
    return this.http.get<any>(this.API);
  }
}
