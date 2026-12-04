
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-confirmation-email',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './confirmation-email.component.html',
  styleUrl: './confirmation-email.component.css'
})
export class ConfirmationEmailComponent implements OnInit {

  isLoading = true;
  isSuccess = false;
  message = '';

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService
  ) {}

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      const token = params.get('token');

      if (!token) {
        this.isLoading = false;
        this.isSuccess = false;
        this.message = 'Le lien de confirmation est invalide.';
        return;
      }

      this.authService.verifyEmail(token).subscribe({

        next: response => {
          this.isLoading = false;
          this.isSuccess = response.success;
          this.message = response.message;
        },

        error: error => {
          this.isLoading = false;
          this.isSuccess = false;

          this.message =
            error.error?.message ||
            'Une erreur est survenue lors de la confirmation de votre adresse e-mail.';
        }

      });

    });

  }

}
