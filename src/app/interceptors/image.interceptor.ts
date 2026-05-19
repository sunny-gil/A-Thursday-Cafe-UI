import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable()
export class ImageInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      map((event) => {
        if (event instanceof HttpResponse && event.body?.data) {
          event.body.data = this.fixImages(event.body.data);
        }
        return event;
      }),
    );
  }

  private fixImages(data: any): any {
    if (Array.isArray(data)) {
      return data.map((item) => this.fixImageItem(item));
    }
    return this.fixImageItem(data);
  }

  private fixImageItem(item: any): any {
    if (item?.image) {
      // 1️⃣ agar already full URL hai → kuch mat karo
      if (item.image.startsWith('http')) {
        return item;
      }

      // 2️⃣ agar assets/img already laga hai → hata do
      const cleanName = item.image.replace(/^\/?assets\/img\//, '');

      // 3️⃣ sirf RELATIVE path set karo
      item.image = `/assets/img/${cleanName}`;
    }
    return item;
  }
}
