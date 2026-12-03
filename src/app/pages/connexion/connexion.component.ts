
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './connexion.component.html',
  styleUrl: './connexion.component.css'
})
export class ConnexionComponent {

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

        // Pour le moment, la session persistante sera ajoutée ensuite.
        this.router.navigate(['/home']);

      },

      error: (error) => {

        console.error('Erreur de connexion :', error);

        this.errorMessage =
          error.error?.message ||
          'Une erreur est survenue lors de la connexion.';

        this.isLoading = false;
      }

    });
  }
}
