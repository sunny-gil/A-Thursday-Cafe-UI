import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, HttpClientModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
})
export class profileComponent {
  
  constructor(private router: Router) {
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login']);
    }
  }

  // change this to test UI
  currentLevel: 'silver' | 'gold' | 'platinum' = 'gold';

  filter: 'day' | 'week' | 'month' = 'day';

  beans = {
    collected: 1240,
    redeemed: 340,
    available: 900,
  };

  orders = [
    {
      name: 'Cappuccino',
      date: 'Today 10:30 AM',
      image: 'assets/img/order1.png',
      plus: 20,
      minus: 0,
    },
    {
      name: 'Cold Coffee',
      date: 'Yesterday 6:20 PM',
      image: 'assets/img/order2.png',
      plus: 15,
      minus: 10,
    },
  ];

  setFilter(type: 'day' | 'week' | 'month') {
    this.filter = type;
    // later → call API here
  }
}
