
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent {

  isLoading = false;
  errorMessage = '';

  credentials = {
    email: '',
    password: ''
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
    this.isLoading = true;

    this.authService.login(this.credentials).subscribe({

      next: (response) => {

        if (!response.success || !response.user) {
          this.errorMessage =
            response.message || 'Impossible de vous connecter.';
          this.isLoading = false;
          return;
        }

        if (response.user.role !== 'admin') {

          this.authService.logout().subscribe({
            complete: () => {
              this.errorMessage =
                'Accès refusé. Ce compte ne possède pas les droits administrateur.';
              this.isLoading = false;
            },
            error: () => {
              this.errorMessage =
                'Accès refusé. Ce compte ne possède pas les droits administrateur.';
              this.isLoading = false;
            }
          });

          return;
        }

        this.router.navigate(['/admin/dashboard']);

      },

      error: (error) => {

        console.error('Erreur de connexion administrateur :', error);

        this.errorMessage =
          error.error?.message ||
          'Une erreur est survenue lors de la connexion.';

        this.isLoading = false;
      }

    });
  }
}
