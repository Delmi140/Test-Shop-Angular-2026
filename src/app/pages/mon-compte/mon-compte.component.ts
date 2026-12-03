
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  AuthService,
  CustomerProfile,
  ChangePasswordData
} from '../../services/auth.service';

@Component({
  selector: 'app-mon-compte',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './mon-compte.component.html',
  styleUrl: './mon-compte.component.css'
})
export class MonCompteComponent implements OnInit {

  profile: CustomerProfile | null = null;

  isLoading = true;
  isSaving = false;

  errorMessage = '';
  successMessage = '';

  isChangingPassword = false;

  passwordErrorMessage = '';
  passwordSuccessMessage = '';

  passwordData: ChangePasswordData = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.getProfile().subscribe({

      next: (response) => {

        if (response.success && response.user) {
          this.profile = { ...response.user };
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

  saveProfile(): void {

    if (!this.profile || this.isSaving) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    this.isSaving = true;

    this.authService.updateProfile(this.profile).subscribe({

      next: (response) => {

        if (response.success) {
          this.successMessage = response.message;
        } else {
          this.errorMessage =
            response.message || 'Impossible de modifier votre profil.';
        }

        this.isSaving = false;
      },

      error: (error) => {

        console.error('Erreur de modification du profil :', error);

        this.errorMessage =
          error.error?.message ||
          'Une erreur est survenue lors de la modification de votre profil.';

        this.isSaving = false;
      }

    });
  }

  changePassword(): void {

    if (this.isChangingPassword) {
      return;
    }

    this.passwordErrorMessage = '';
    this.passwordSuccessMessage = '';

    if (this.passwordData.newPassword === this.passwordData.currentPassword) {
      this.passwordErrorMessage =
        'Le nouveau mot de passe doit être différent de l’ancien.';
      return;
    }

    if (this.passwordData.newPassword.length < 12) {
      this.passwordErrorMessage =
        'Le nouveau mot de passe doit contenir au moins 12 caractères.';
      return;
    }

    if (
      this.passwordData.newPassword !==
      this.passwordData.confirmPassword
    ) {
      this.passwordErrorMessage =
        'Les deux nouveaux mots de passe ne correspondent pas.';
      return;
    }

    this.isChangingPassword = true;

    this.authService.changePassword(this.passwordData).subscribe({

      next: (response) => {

        if (response.success) {

          this.passwordSuccessMessage = response.message;

          this.passwordData = {
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
          };

        } else {

          this.passwordErrorMessage = response.message;

        }

        this.isChangingPassword = false;
      },

      error: (error) => {

        console.error('Erreur changement mot de passe :', error);

        this.passwordErrorMessage =
          error.error?.message ||
          'Une erreur est survenue lors du changement de mot de passe.';

        this.isChangingPassword = false;
      }

    });
  }

}
