import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BannerService } from '../../service/banner.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './banner.html',
  styleUrls: ['./banner.css']
})
export class BannerComponent implements OnInit, OnDestroy {

  baseUrl = environment.Image_URL;
  banners: any[] = [];
  currentIndex = 0;
  intervalId: any;

  constructor(private bannerService: BannerService) {}

  ngOnInit(): void {
    this.loadActiveBanners();
  }

  ngOnDestroy(): void {
    this.clearSlider();
  }

  loadActiveBanners() {
    this.bannerService.getActiveBanners().subscribe({
      next: (res) => {
        this.banners = res || [];

        if (this.banners.length > 1) {
          this.startSlider();
        }
      },
      error: (err) => console.error(err)
    });
  }

  /* ================= SLIDER LOGIC ================= */

  startSlider() {
    this.clearSlider(); // safety
    this.intervalId = setInterval(() => {
      this.next();
    }, 4000); // ⏱️ 4 seconds
  }

  clearSlider() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  next() {
    this.currentIndex =
      (this.currentIndex + 1) % this.banners.length;
  }

  prev() {
    this.currentIndex =
      (this.currentIndex - 1 + this.banners.length) % this.banners.length;
  }

  /* ===== CLICK EVENTS ===== */

  onImageClick() {
    this.next();
    this.startSlider(); // reset timer on click
  }

  goTo(index: number) {
    this.currentIndex = index;
    this.startSlider(); // reset timer
  }
}
