import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileService } from '../../service/profile.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
})
export class profileComponent implements OnInit {
  constructor(
    private router: Router,
    private profileService: ProfileService,
  ) {
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login']);
    }
  }

  userName: string = '';
  greeting: string = '';

  currentLevel: 'silver' | 'gold' | 'platinum' = 'silver';

  filter: 'day' | 'week' | 'month' = 'day';

  beans = {
    collected: 0,
    redeemed: 0,
    available: 0,
  };

  orders: any[] = [];

  ngOnInit(): void {
    this.setGreeting();
    this.loadProfile();
  }

  /* ================= GREETING ================= */
  setGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) {
      this.greeting = 'Good Morning';
    } else if (hour < 18) {
      this.greeting = 'Good Afternoon';
    } else {
      this.greeting = 'Good Evening';
    }
  }

  /* ================= LOAD PROFILE ================= */
  loadProfile() {
    this.profileService.getProfile().subscribe({
      next: (res) => {
        const data = res.data;

        this.userName = data.name;
        this.currentLevel = data.level;
        this.beans = data.beans;

        // ✅ Orders yahin se set karo
        this.orders = data.orders || [];
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  /* ================= LOAD ORDERS ================= */
  loadOrders() {
    this.profileService.getOrders(this.filter).subscribe({
      next: (res) => {
        this.orders = res.data.map((o: any) => ({
          name: o.name,
          date: new Date(o.date).toLocaleString(),
          image: o.image ? `http://localhost:3000/uploads/${o.image}` : 'assets/img/order1.png',
          plus: o.plus,
          minus: o.minus,
        }));
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  setFilter(type: 'day' | 'week' | 'month') {
    this.filter = type;
    this.loadOrders();
  }

  goToMenu() {
    this.router.navigate(['/products']);
  }
}
