import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  // mode: 'email' | 'mobile' = 'email';
  mode: 'email' | 'mobile' = 'mobile';
  otpStep = false;

  emailForm: any;
  mobileForm: any;
  otpForm: any;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
  ) {
    this.emailForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });

    this.mobileForm = this.fb.group({
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    });

    this.otpForm = this.fb.group({
      otp: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
    });
  }
  switchMode(type: 'email' | 'mobile') {
    this.mode = type;
    this.otpStep = false;
  }

  // EMAIL LOGIN
  // emailLogin() {
  //   if (this.emailForm.invalid) return;

  //   this.auth.loginWithEmail(this.emailForm.value).subscribe({
  //     next: (res: any) => {

  //       localStorage.setItem('token', res.token);
  //       this.router.navigate(['/profile']);
  //     },
  //     error: (err) => alert(err.error.message),
  //   });
  // }

  emailLogin() {
    if (this.emailForm.invalid) return;

    this.auth.loginWithEmail(this.emailForm.value).subscribe({
      next: (res: any) => {
        console.log('Login Response:', res);
        // ✅ 1️⃣ TOKEN STORE
        localStorage.setItem('token', res.token || res.data?.token);

        // ✅ 2️⃣ USER STORE (YAHI ADD KARNA THA)
        localStorage.setItem('user', JSON.stringify(res.user));

        // ✅ 3️⃣ REDIRECT
        this.router.navigate(['/profile']);
      },
      error: (err) => alert(err.error.message),
    });
  }

  // SEND OTP
  sendOtp() {
    if (this.mobileForm.invalid) return;

    this.auth.sendOtp(this.mobileForm.value.mobile).subscribe({
      next: () => (this.otpStep = true),
      error: (err) => alert(err.error.message),
    });
  }

  onlyNumber(event: KeyboardEvent) {
    if (!/^[0-9]$/.test(event.key)) {
      event.preventDefault();
    }
  }

  // VERIFY OTP
  verifyOtp() {
    if (this.otpForm.invalid) return;

    const payload = {
      mobile: this.mobileForm.value.mobile,
      otp: this.otpForm.value.otp,
    };

    this.auth.verifyOtp(payload).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token);
        this.router.navigate(['/profile']);
      },
      error: (err) => alert(err.error.message),
    });
  }

  goRegister() {
    this.router.navigate(['/register']);
  }
}
