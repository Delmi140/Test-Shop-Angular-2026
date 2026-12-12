
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  ContactService,
  ContactFormData
} from '../../services/contact.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  formData: ContactFormData = {
    first_name: '',
    last_name: '',
    phone: '',
    email: '',
    order_number: '',
    subject: '',
    message: ''
  };

  isLoading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private contactService: ContactService) {}

  submitForm(): void {

    this.successMessage = '';
    this.errorMessage = '';

    if (this.isLoading) {
      return;
    }

    this.isLoading = true;

    this.contactService.submitContact(this.formData).subscribe({

      next: (response) => {
        this.isLoading = false;

        if (response.success) {
          this.successMessage = response.message;
          this.formData = {
            first_name: '',
            last_name: '',
            phone: '',
            email: '',
            order_number: '',
            subject: '',
            message: ''
          };
        } else {
          this.errorMessage = response.message;
        }
      },

      error: (error) => {
        this.isLoading = false;

        this.errorMessage =
          error.error?.message ||
          'Une erreur est survenue. Veuillez réessayer.';
      }

    });
  }
}

