

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { CheckoutService, ConfirmedOrderResponse } from '../../services/checkout.service';

@Component({
  selector: 'app-paiement',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './paiement.component.html',
  styleUrl: './paiement.component.css'
})
export class PaiementComponent implements OnInit {

  isLoading = true;
  errorMessage = '';

  order: ConfirmedOrderResponse | null = null;

  paymentStatus = '';
  

  constructor(
    private route: ActivatedRoute,
    private checkoutService: CheckoutService
  ) {}

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      const sessionId = params.get('session_id');
      const cancelled = params.get('cancelled');

      if (cancelled === '1') {
        this.paymentStatus = 'cancelled';
        this.isLoading = false;
        return;
      }

      if (!sessionId) {
        this.paymentStatus = 'unknown';
        this.isLoading = false;
        return;
      }

      this.loadOrder(sessionId);

    });
  }

  loadOrder(sessionId: string): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.checkoutService.getOrderBySession(sessionId).subscribe({

      next: (response: ConfirmedOrderResponse) => {

        this.order = response;

        if (
          response.success &&
          response.paymentStatus === 'paid' &&
          response.transactionStatus === 'paid'
        ) {
          this.paymentStatus = 'success';
        } else {
          this.paymentStatus = 'pending';
        }

        this.isLoading = false;

      },

      error: (error) => {

        console.error('Erreur de récupération de la commande :', error);

        this.errorMessage =
          'Impossible de récupérer les informations de votre commande.';

        this.isLoading = false;

      }

    });
  }

  hasDiscount(): boolean {
    return Number(this.order?.discountAmount ?? 0) > 0;
  }

}



