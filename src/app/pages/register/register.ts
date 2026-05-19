import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  Validators,
  AbstractControl,
  ValidationErrors,
  FormGroup,
} from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) return null;

  return password === confirmPassword ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class RegisterComponent {
  registerForm!: FormGroup;

  showPassword = false;
  showConfirmPassword = false;
  isSubmitting = false;

  // 🔥 NEW STATES
  showOtpModal = false;
  showSuccessModal = false;
  otpValue = '';
  registeredEmail = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private cd: ChangeDetectorRef,
  ) {
    this.registerForm = this.fb.group(
      {
        username: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required],
      },
      { validators: passwordMatchValidator },
    );
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  register(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true; // 🔥 START LOADER
    const payload = this.registerForm.value;
    this.registeredEmail = payload.email;

    const API_URL = `${environment.API_BASE_URL}/auth/register`;

    this.http.post(API_URL, payload).subscribe({
      next: () => {
        // 🔥 OPEN OTP MODAL
        this.showOtpModal = true;
      },
      error: (err) => {
        alert(err?.error?.message || 'Registration failed');
      },
    });
  }

  verifyOtp(): void {
    const API_URL = `${environment.API_BASE_URL}/auth/verify-otp`;

    this.http
      .post(API_URL, {
        email: this.registeredEmail,
        otp: this.otpValue,
      })
      .subscribe({
        next: () => {
          this.showOtpModal = false;
          this.showSuccessModal = true;
          this.cd.detectChanges();
        },
        error: (err) => {
          alert(err?.error?.message || 'Invalid OTP');
        },
      });
  }

  goLogin(): void {
    this.router.navigate(['/login']);
  }
}
