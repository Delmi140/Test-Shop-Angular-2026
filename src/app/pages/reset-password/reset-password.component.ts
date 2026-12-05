
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})
export class ResetPasswordComponent {
  token = '';
  newPassword = '';
  confirmPassword = '';

  message = '';
  errorMessage = '';
  isLoading = false;
  isTokenMissing = false;

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService
  ) {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
    this.isTokenMissing = !this.token;
  }

  onSubmit(): void {
    this.message = '';
    this.errorMessage = '';

    if (!this.token) {
      this.errorMessage = 'Le lien de réinitialisation est invalide.';
      return;
    }

    if (this.newPassword.length < 12) {
      this.errorMessage =
        'Le mot de passe doit contenir au moins 12 caractères.';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage =
        'Les deux mots de passe ne correspondent pas.';
      return;
    }

    this.isLoading = true;

    this.authService.resetPassword({
      token: this.token,
      newPassword: this.newPassword,
      confirmPassword: this.confirmPassword
    }).subscribe({
      next: (response) => {
        this.message = response.message;
        this.newPassword = '';
        this.confirmPassword = '';
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message ||
          'Une erreur est survenue lors de la réinitialisation.';
        this.isLoading = false;
      }
    });
  }
}
