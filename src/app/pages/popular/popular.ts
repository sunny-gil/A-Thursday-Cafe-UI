import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PopularService } from '../../service/popular.service';
import { take, finalize, map } from 'rxjs';

@Component({
  selector: 'app-popular',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './popular.html',
  styleUrls: ['./popular.css'],
})
export class popularComponent implements OnInit {
  popularList: any[] = [];
  isLoading = true;
  errorMessage = '';

  readonly DEFAULT_IMG = 'assets/img/default.png';

  /* 🔥 DRAG VARIABLES */
  private isDragging = false;
  private startX = 0;
  private scrollLeft = 0;

  constructor(
    private popularService: PopularService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadPopular();
  }

  /* ================= LOAD ================= */

  loadPopular(): void {
    this.isLoading = true;

    this.popularService
      .getPopular()
      .pipe(
        take(1),
        map((res) => {
          if (res?.success && Array.isArray(res.data)) {
            return res.data.map((item: any) => ({
              ...item,
              image: item.image || this.DEFAULT_IMG,
            }));
          }
          return [];
        }),
        finalize(() => {
          this.isLoading = false;
        }),
      )
      .subscribe({
        next: (data) => {
          this.popularList = data;

          if (!data.length) {
            this.errorMessage = 'No popular items found';
          }

          this.cdr.detectChanges();
        },
        error: () => {
          this.errorMessage = 'Failed to load popular products';
        },
      });
  }

  /* ================= DRAG SCROLL ================= */

  startDrag(event: MouseEvent, container: HTMLElement) {
    this.isDragging = true;
    container.classList.add('dragging');
    this.startX = event.pageX - container.offsetLeft;
    this.scrollLeft = container.scrollLeft;
  }

  stopDrag(container: HTMLElement) {
    this.isDragging = false;
    container.classList.remove('dragging');
  }

  onDrag(event: MouseEvent, container: HTMLElement) {
    if (!this.isDragging) return;

    event.preventDefault();
    const x = event.pageX - container.offsetLeft;
    const walk = (x - this.startX) * 1.5;
    container.scrollLeft = this.scrollLeft - walk;
  }
}
