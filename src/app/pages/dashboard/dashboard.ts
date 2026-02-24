import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../service/dashboard.service';

import { BannerComponent } from '../banner/banner';
import { VideoSlideComponent } from '../video-slide/video-slide';
import { BlogComponent } from '../blog/blog';
import { popularComponent } from '../popular/popular';
import { aboutComponent } from '../about/about';
import { FeedbackComponent } from '../feedback-slider/feedback-slider';
import { ProductsComponent } from '../products/products';
import { SourceComponent } from '../source/source';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    BannerComponent,
    VideoSlideComponent,
    BlogComponent,
    popularComponent,
    aboutComponent,
    FeedbackComponent,
    ProductsComponent,
    SourceComponent
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class DashboardComponent implements OnInit, OnDestroy {

  homeData: any = null;
  private observer!: IntersectionObserver;

  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadHomeData();
  }

  loadHomeData(): void {
    this.dashboardService.getHomeData().subscribe({
      next: (res) => {
        this.homeData = res.data;

        // Force UI update
        this.cdr.detectChanges();

        // Wait for DOM render then attach observer
        setTimeout(() => {
          this.initObserver();
        });
      },
      error: (err) => {
        console.error('Home API Error:', err);
      }
    });
  }

  initObserver(): void {

    const isMobile = window.innerWidth <= 600;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          } else {
            entry.target.classList.remove('in-view');
          }
        });
      },
      {
        threshold: isMobile ? 0.15 : 0.25
      }
    );

    document
      .querySelectorAll('.cafe-section')
      .forEach(section => this.observer.observe(section));
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}