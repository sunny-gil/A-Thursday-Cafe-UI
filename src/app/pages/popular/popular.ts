import {
  Component,
  OnInit,
  AfterViewInit,
  ViewChild,
  ElementRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { PopularService } from '../../service/popular.service';
import { environment } from '../../../environments/environment';
import { take, finalize, map } from 'rxjs';

declare var Swiper: any;

@Component({
  selector: 'app-popular',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './popular.html',
  styleUrls: ['./popular.css']
})
export class popularComponent implements OnInit, AfterViewInit {

  @ViewChild('popularSwiper', { static: false })
  swiperRef!: ElementRef;

  popularList: any[] = [];
  isLoading = true;
  errorMessage = '';

  private swiperInstance: any;

  readonly DEFAULT_IMG = 'assets/img/default.png';


  constructor(private popularService: PopularService) {}

  ngOnInit(): void {
    this.loadPopular();
  }

  ngAfterViewInit(): void {}

  /* ================= LOAD (FAST) ================= */

  loadPopular(): void {
    this.isLoading = true;

    this.popularService.getPopular().pipe(
      take(1), // ✅ fast & safe (single call)
      map(res => {
        if (res?.success && Array.isArray(res.data)) {
          return res.data.map((item: any) => ({
            ...item,
            image: item.image || this.DEFAULT_IMG
          }));
        }
        return [];
      }),
      finalize(() => {
        this.isLoading = false; // ✅ clean loader stop
      })
    )
    .subscribe({
      next: (data) => {
        this.popularList = data;

        if (data.length) {
          // ✅ DOM render ke baad swiper init
          queueMicrotask(() => this.initSwiper());
        } else {
          this.errorMessage = 'No popular items found';
        }
      },
      error: () => {
        this.errorMessage = 'Failed to load popular products';
      }
    });
  }

  /* ================= SWIPER ================= */

  initSwiper(): void {
    if (!this.swiperRef || this.swiperInstance) return;

    this.swiperInstance = new Swiper(this.swiperRef.nativeElement, {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      grabCursor: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false
      },
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }
    });
  }
}
