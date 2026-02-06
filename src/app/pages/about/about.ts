import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AboutService } from '../../service/about.service';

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

  aboutData: AboutItem | null = null;
  isLoading = true;
  errorMessage = '';

  constructor(private aboutService: AboutService) {}

  ngOnInit(): void {
    this.aboutService.getAbout().subscribe({
      next: (res) => {
        if (res.success && res.data.length > 0) {
          this.aboutData = res.data[0];
        } else {
          this.errorMessage = 'No about data found';
        }
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load about section';
        this.isLoading = false;
      }
    });
  }
}
