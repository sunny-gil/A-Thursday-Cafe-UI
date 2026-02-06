import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { HeaderComponent } from './shared/header/header';
import { FooterComponent } from './shared/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  protected readonly title = signal('a-thursday-frontend');

  // 🔥 HEADER + SCROLL-UP animation (Angular-safe)
  @HostListener('window:scroll', [])
  onWindowScroll() {
    const header = document.getElementById('header');
    const scrollUp = document.getElementById('scroll-up');

    if (header) {
      window.scrollY >= 50
        ? header.classList.add('scroll-header')
        : header.classList.remove('scroll-header');
    }

    if (scrollUp) {
      window.scrollY >= 350
        ? scrollUp.classList.add('show-scroll')
        : scrollUp.classList.remove('show-scroll');
    }
  }
}
