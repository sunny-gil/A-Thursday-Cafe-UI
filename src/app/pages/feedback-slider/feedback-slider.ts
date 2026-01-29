import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { FeedbackService } from '../../service/feedback.service';

@Component({
  selector: 'app-feedback-slider',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './feedback-slider.html',
  styleUrls: ['./feedback-slider.css'],
})
export class FeedbackComponent implements OnInit {

  // ===== UI STATES =====
  showModal = false;
  showLoginModal = false;   // ✅ FIX 1 (MISSING STATE)
  rating = 0;
  message = '';
  wordCount = 0;

  // ===== DATA =====
  stars = [1, 2, 3, 4, 5];
  feedbacks: any[] = [];

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.loadFeedbacks();
  }

  // =============================
  // OPEN MODAL (LOGIN CHECK)
  // =============================
  openModal() {
    const token = localStorage.getItem('token');

    if (!token) {
      this.showLoginModal = true;
      this.showModal = false; // ✅ safety
      return;
    }

    this.showModal = true;
  }

  // =============================
  // LOGIN MODAL ACTIONS
  // =============================
  goToLogin() {
    this.showLoginModal = false;
    window.location.href = '/login';
  }

  closeLoginModal() {
    this.showLoginModal = false;
  }

  // =============================
  // CLOSE FEEDBACK MODAL
  // =============================
  closeModal() {
    this.showModal = false;
    this.rating = 0;
    this.message = '';
    this.wordCount = 0;
  }

  // =============================
  // WORD COUNT (MAX 100)
  // =============================
  countWords() {
    this.wordCount = this.message.trim()
      ? this.message.trim().split(/\s+/).length
      : 0;

    if (this.wordCount > 100) {
      this.message = this.message
        .trim()
        .split(/\s+/)
        .slice(0, 100)
        .join(' ');
      this.wordCount = 100;
    }
  }

  // =============================
  // SUBMIT FEEDBACK
  // =============================
  submitFeedback() {
    if (!this.rating || !this.message) return;

    const payload = {
      rating: this.rating,
      message: this.message,
    };

    // ✅ Close immediately
    this.closeModal();

    this.feedbackService.createFeedback(payload).subscribe({
      next: () => this.loadFeedbacks(),
      error: (err) => console.error(err),
    });
  }

  // =============================
  // LOAD FEEDBACKS
  // =============================
  loadFeedbacks() {
    this.feedbackService.getAllFeedbacks().subscribe({
      next: (res) => (this.feedbacks = res),
      error: (err) => console.error(err),
    });
  }
}
