import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
})
export class HeaderComponent {

  menuOpen = false;

  constructor(private router: Router) {}

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  /**
   * 🔥 MAIN FIX
   * Same route par bhi click hone par
   * API first click me hi chale
   */
  navigate(path: string) {
    this.closeMenu();

    if (this.router.url === path) {
      // force reload same route
      this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
        this.router.navigate([path]);
      });
    } else {
      this.router.navigate([path]);
    }
  }

  goToProfile() {
    const token = localStorage.getItem('token');

    this.closeMenu();

    if (token) {
      this.navigate('/profile');
    } else {
      this.navigate('/login');
    }
  }

    goToCart() {
    const token = localStorage.getItem('token');

    this.closeMenu();

    if (token) {
      this.navigate('/cart');
    } else {
      this.navigate('/login');
    }
  }
}
