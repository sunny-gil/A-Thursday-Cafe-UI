import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ContactUsService } from '../../service/contact_us.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class contactComponent {

  contactForm!: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private ContactUsService: ContactUsService
  ) {
    /* 👇 FORM INSIDE CONSTRUCTOR */
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      circle: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      city: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      state: [''],
      message: ['', Validators.required]
    });
  }

  submitForm() {

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    this.ContactUsService.submitContact(this.contactForm.value)
      .subscribe({
        next: () => {
          alert("✅ Message sent successfully");
          this.contactForm.reset();
          this.isSubmitting = false;
        },
        error: () => {
          alert("❌ Failed to send message");
          this.isSubmitting = false;
        }
      });
  }
}
