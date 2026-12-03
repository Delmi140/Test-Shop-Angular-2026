
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './inscription.component.html',
  styleUrl: './inscription.component.css'
})
export class InscriptionComponent {

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  account = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  submitForm(): void {

    if (this.isLoading) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    if (this.account.password !== this.account.confirmPassword) {
      this.errorMessage = 'Les deux mots de passe ne correspondent pas.';
      return;
    }

    if (this.account.password.length < 12) {
      this.errorMessage = 'Le mot de passe doit contenir au moins 12 caractères.';
      return;
    }

    this.isLoading = true;

    const registerData = {
      firstName: this.account.firstName,
      lastName: this.account.lastName,
      email: this.account.email,
      phone: this.account.phone,
      password: this.account.password
    };

    this.authService.register(registerData).subscribe({

      next: (response) => {

        if (!response.success) {
          this.errorMessage = response.message;
          this.isLoading = false;
          return;
        }

        this.successMessage = 'Votre compte a été créé avec succès.';

        setTimeout(() => {
          this.router.navigate(['/connexion']);
        }, 1500);

      },

      error: (error) => {

        console.error('Erreur inscription :', error);

        this.errorMessage =
          error.error?.message ||
          'Une erreur est survenue lors de la création du compte.';

        this.isLoading = false;
      }

    });
  }
}

