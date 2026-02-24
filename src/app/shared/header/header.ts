import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule,
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class HeaderComponent {
  mobileOpen = false;

  constructor(private router: Router) {}

  navigate(path: string) {
    this.router.navigate([path]);
  }

  toggleMobile() {
    this.mobileOpen = !this.mobileOpen;
  }

  closeMobile() {
    this.mobileOpen = false;
  }
  goToProfile() {
    const token = localStorage.getItem('token');
    token ? this.router.navigate(['/profile']) : this.router.navigate(['/login']);
  }

  goToCart() {
    const token = localStorage.getItem('token');
    token ? this.router.navigate(['/cart']) : this.router.navigate(['/login']);
  }
  goToBlogs() {
    const token = localStorage.getItem('token');
    token ? this.router.navigate(['/blogs']) : this.router.navigate(['/login']);
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  @HostListener('document:click', ['$event'])
  handleClick(event: any) {
    if (!event.target.closest('.mobile-menu') && !event.target.closest('.hamburger')) {
      this.mobileOpen = false;
    }
  }
}
