import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {

  
   private API_URL = `${environment.API_BASE_URL}/auth`;

  constructor(private http: HttpClient) {}

  // REGISTER
  register(data: any): Observable<any> {

    alert(data)
    return this.http.post(`${this.API_URL}/register`, data);
  }

  // EMAIL LOGIN
  loginWithEmail(data: any): Observable<any> {
    return this.http.post(`${this.API_URL}/login`, data);
  }
   verifyOtp(data: any): Observable<any> {
    return this.http.post(`${this.API_URL}/verify-otp`, data);
  }

  // SEND OTP
  sendOtp(mobile: string): Observable<any> {
    return this.http.post(`${this.API_URL}/send-otp`, { mobile });
  }

  // // VERIFY OTP
  // verifyOtp(data: any): Observable<any> {
  //   return this.http.post(`${this.API_URL}/verify-otp`, data);
  // }
}
