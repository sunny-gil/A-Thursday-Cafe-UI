import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../service/dashboard.service';
import { popularComponent } from '../popular/popular';
import { aboutComponent } from '../about/about';
import { ProductsComponent } from '../products/products';
import { SourceComponent } from '../source/source';
import { FeedbackComponent } from '../feedback-slider/feedback-slider';
import { BlogComponent } from '../blog/blog';
import { BannerComponent } from "../banner/banner";
import { VideoSlideComponent } from "../video-slide/video-slide";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    popularComponent,
    aboutComponent,
    ProductsComponent,
    SourceComponent,
    FeedbackComponent,
    FeedbackComponent,
    BlogComponent,
    BannerComponent,
    VideoSlideComponent
],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class DashboardComponent implements OnInit {
  homeData: any = null;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getHomeData().subscribe({
      next: (res) => {
        console.log('API DATA:', res); // 🔥 DEBUG
        this.homeData = res.data;
      },
      error: (err) => {
        console.error('API ERROR:', err);
      },
    });
  }
}
