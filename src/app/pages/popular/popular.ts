import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PopularService } from '../../service/popular.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-popular',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './popular.html',
  styleUrls: ['./popular.css']
})
export class popularComponent implements OnInit {

  popularList: any[] = [];
  baseUrl = environment.Image_URL;

  isLoading = true;
  errorMessage = '';

  constructor(private popularService: PopularService) {}

  ngOnInit(): void {
    this.loadPopular();
  }

  loadPopular() {
    this.popularService.getPopular().subscribe({
      next: (res) => {
        if (res.success) {
          // 🔥 image path fix
          this.popularList = res.data.map((item: any) => ({
            ...item,
            image: item.image
              ? this.baseUrl +'/'+ item.image
              : 'assets/img/default.png'
          }));
        }
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load popular products';
        this.isLoading = false;
      }
    });
  }
}
