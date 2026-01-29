import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AboutService {
    private apiUrl = `${environment.API_BASE_URL}/api/about`;

  constructor(private http: HttpClient) {}

  getAbout(): Observable<any> {
    console.log(this.apiUrl)
    return this.http.get<any>(this.apiUrl);
  }
}
