import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BlogService {

  private api = `${environment.API_BASE_URL}/api/blogs`;

  constructor(private http: HttpClient) {}

  getBlogs() {
    return this.http.get<any[]>(this.api);
  }

  addBlog(formData: FormData) {
    return this.http.post(this.api, formData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
  }
}
