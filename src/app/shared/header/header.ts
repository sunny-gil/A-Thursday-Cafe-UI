import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
})
export class HeaderComponent {

  menuOpen = false;

  constructor(private router: Router) {
    // this.router.events
    //   .pipe(filter(event => event instanceof NavigationEnd))
    //   .subscribe(() => {
    //     this.closeMenu(); // 🔥 navigation ke baad menu close
    //   });
  }
  onNavClick() {
  this.menuOpen = false;   // 🔥 close menu first
}

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }


  goToProfile() {
  const token = localStorage.getItem('token');

  if (token) {
    this.router.navigate(['/profile']);
  } else {
    this.router.navigate(['/login']);
  }
}
}
