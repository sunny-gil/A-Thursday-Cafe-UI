import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FeedbackService {
  private apiUrl = `${environment.API_BASE_URL}/feedback`;

  constructor(private http: HttpClient) {}

  // =============================
  // GET ALL FEEDBACKS (PUBLIC)
  // =============================
  getAllFeedbacks(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // =============================
  // CREATE FEEDBACK (AUTH)
  // =============================
  createFeedback(data: { rating: number; message: string }): Observable<any> {
    const token = localStorage.getItem('token');
    console.log(token);
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.post(this.apiUrl, data, { headers });
  }
}
