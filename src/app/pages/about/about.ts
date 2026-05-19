import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AboutService } from '../../service/about.service';
import { take, finalize } from 'rxjs';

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
  styleUrls: ['./about.css'],
})
export class aboutComponent implements OnInit {
  aboutData!: AboutItem;

  // OLD variables – unchanged
  isLoading = true;
  errorMessage = '';

  constructor(
    private aboutService: AboutService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    // OLD behaviour – same
    this.isLoading = true;

    this.aboutService
      .getAbout()
      .pipe(
        take(1), // ✅ single subscription (safe)
        finalize(() => {
          // ✅ loader closes immediately after API response
          this.isLoading = false;
          this.cdr.detectChanges(); // ✅ loader close hone ke baad trigger
        }),
      )
      .subscribe({
        next: (res) => {
          // OLD response logic – unchanged
          if (res && res.success && res.data && res.data.length > 0) {
            this.aboutData = res.data[0];
          }
        },
        error: () => {
          this.errorMessage = 'Failed to load about section';
        },
      });
    this.cdr.detectChanges();
  }
}
