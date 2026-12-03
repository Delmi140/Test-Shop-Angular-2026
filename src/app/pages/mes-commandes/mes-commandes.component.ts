
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  CheckoutService,
  CustomerOrder
} from '../../services/checkout.service';

@Component({
  selector: 'app-mes-commandes',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './mes-commandes.component.html',
  styleUrl: './mes-commandes.component.css'
})
export class MesCommandesComponent implements OnInit {

  orders: CustomerOrder[] = [];

  isLoading = true;
  errorMessage = '';

  constructor(private checkoutService: CheckoutService) {}

  ngOnInit(): void {

    this.checkoutService.getMyOrders().subscribe({

      next: (response) => {

        if (response.success) {
          this.orders = response.orders;
        } else {
          this.errorMessage = response.message;
        }

        this.isLoading = false;
      },

      error: (error) => {

        console.error('Erreur historique commandes :', error);

        this.errorMessage =
          error.error?.message ||
          'Impossible de récupérer vos commandes.';

        this.isLoading = false;
      }

    });
  }

  getOrderStatus(status: string): string {
    const statuses: Record<string, string> = {
      pending: 'En attente',
      confirmed: 'Confirmée',
      processing: 'En préparation',
      shipped: 'Expédiée',
      delivered: 'Livrée',
      cancelled: 'Annulée'
    };

    return statuses[status] || status;
  }

  getPaymentStatus(status: string): string {
    const statuses: Record<string, string> = {
      pending: 'En attente',
      paid: 'Payé',
      failed: 'Échoué',
      refunded: 'Remboursé'
    };

    return statuses[status] || status;
  }

}
