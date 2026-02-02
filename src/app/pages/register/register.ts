import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

/* 🔐 Password Match Validator */
function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword
    ? null
    : { passwordMismatch: true };
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class RegisterComponent {

  registerForm;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.registerForm = this.fb.group(
      {
        username: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required],
      },
      {
        validators: passwordMatchValidator
      }
    );
  }

  register(): void {
    if (this.registerForm.invalid) {
      if (this.registerForm.errors?.['passwordMismatch']) {
        alert('❌ Password and Confirm Password do not match');
      } else {
        alert('❌ Please fill all required fields correctly');
      }
      return;
    }

    // ❌ confirmPassword ko payload se hatao
    // const { confirmPassword, ...payload } = this.registerForm.value;

    const API_URL = `${environment.API_BASE_URL}/auth/register`;

    this.http.post(API_URL, this.registerForm.value).subscribe({
      next: () => {
        alert('✅ Registration successful');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert(err?.error?.message || '❌ Registration failed');
      }
    });
  }

  goLogin(): void {
    this.router.navigate(['/login']);
  }
}
