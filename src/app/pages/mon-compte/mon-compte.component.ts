
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { AuthService, CustomerProfile } from '../../services/auth.service';

@Component({
  selector: 'app-mon-compte',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './mon-compte.component.html',
  styleUrl: './mon-compte.component.css'
})
export class MonCompteComponent implements OnInit {

  profile: CustomerProfile | null = null;

  isLoading = true;
  errorMessage = '';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getProfile().subscribe({

      next: (response) => {
        if (response.success && response.user) {
          this.profile = response.user;
        } else {
          this.errorMessage =
            response.message || 'Impossible de récupérer votre profil.';
        }

        this.isLoading = false;
      },

      error: (error) => {
        console.error('Erreur de récupération du profil :', error);

        this.errorMessage =
          error.error?.message ||
          'Une erreur est survenue lors du chargement de votre profil.';

        this.isLoading = false;
      }

    });
  }
}
