import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-video-slide',
  imports: [CommonModule],
  templateUrl: './video-slide.html',
  styleUrls: ['./video-slide.css'],
})
export class VideoSlideComponent {
 videoSrc = 'assets/videos/810-360 (1).mp4';
}
 