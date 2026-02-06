import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AboutService } from '../../service/about.service';
import { environment } from '../../../environments/environment';

interface AboutItem {

  title: string;
  description: string;
  image: string;

}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class aboutComponent implements OnInit {

  aboutData!: AboutItem;
  // apiBaseUrl = environment.Image_URL;
  

  constructor(private aboutService: AboutService) {}

  ngOnInit(): void {
    this.aboutService.getAbout().subscribe({
      next: (res) => {
        // ✅ ARRAY ka first element
        if (res.success && res.data.length > 0) {
          this.aboutData = res.data[0];
        }
      },
      error: (err) => {
        console.error('About API error', err);
      }
    });
  }
}
