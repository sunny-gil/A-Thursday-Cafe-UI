import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ContactUsService {
  private API_URL = `${environment.API_BASE_URL}/contact_us`;

  constructor(private http: HttpClient) {}

  submitContact(data: any): Observable<any> {
    return this.http.post(this.API_URL, data);
  }
}
