import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class RegisterComponent {
  registerForm: any;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private http: HttpClient,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      password: ['', Validators.required],
    });
  }

  register() {
    if (this.registerForm.invalid) return;
   
    const API_URL = 'http://localhost:5000/api/auth/register';
    this.http.post(API_URL, this.registerForm.value).subscribe({
      next: (res: any) => {
        alert('Registration successful');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert(err?.error?.message || 'Registration failed');
      },
    });
  }

  // register() {
  //   if (this.registerForm.invalid) return;

  //   this.auth.register(this.registerForm.value).subscribe({
  //     next: () => {
  //       alert('Registration successful');
  //       this.router.navigate(['/login']);
  //     },
  //     error: (err) => alert(err.error.message),
  //   });
  // }

  goLogin() {
    this.router.navigate(['/login']);
  }
}
