import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PopularService } from '../../service/popular.service';

declare var Swiper: any;

@Component({
  selector: 'app-popular',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './popular.html',
  styleUrls: ['./popular.css']
})
export class popularComponent implements OnInit, AfterViewInit {

  popularList: any[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private popularService: PopularService) {}

  ngOnInit(): void {
    this.loadPopular();
  }

  ngAfterViewInit(): void {
    // Swiper init data ke baad hoga
  }

  loadPopular() {
    this.isLoading = true;

    this.popularService.getPopular().subscribe({
      next: (res) => {
        if (res.success && Array.isArray(res.data)) {
          this.popularList = res.data.map((item: any) => ({
            ...item,
            image: item.image

              ? item.image

              : 'assets/img/default.png'
          }));

          // 🔥 DATA AANE KE BAAD SWIPER INIT
          setTimeout(() => {
            this.initSwiper();
          }, 0);
        } else {
          this.errorMessage = 'No popular items found';
        }
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load popular products';
        this.isLoading = false;
      }
    });
  }

  initSwiper() {
    const swiperEl = document.querySelector('.popular__swiper');
    if (!swiperEl) return;

    new Swiper('.popular__swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      grabCursor: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
      }
    });
  }
}
