
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  AdminService,
  AdminUser,
  AdminOrder,
  AdminMessage,
  AdminPayment
} from '../../services/admin.service';

type AdminSection = 'users' | 'orders' | 'messages' | 'payments';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {

  activeSection: AdminSection = 'users';

  // Utilisateurs
  users: AdminUser[] = [];
  isLoadingUsers = false;
  usersError = '';

  // Commandes
  orders: AdminOrder[] = [];
  isLoadingOrders = false;
  ordersError = '';

  // Messages de contact
  messages: AdminMessage[] = [];
  isLoadingMessages = false;
  messagesError = '';

  // Paiements
  payments: AdminPayment[] = [];
  isLoadingPayments = false;
  paymentsError = '';

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadOrders();
    this.loadMessages();
    this.loadPayments();
  }

  // Récupérer les utilisateurs
  loadUsers(): void {

    this.isLoadingUsers = true;
    this.usersError = '';

    this.adminService.getUsers().subscribe({

      next: (response) => {

        if (response.success) {
          this.users = response.users;
        } else {
          this.usersError = response.message;
        }

        this.isLoadingUsers = false;
      },

      error: (error) => {

        console.error('Erreur de récupération des utilisateurs :', error);

        this.usersError =
          error.error?.message ||
          'Impossible de récupérer les utilisateurs.';

        this.isLoadingUsers = false;
      }

    });
  }

  // Récupérer les commandes
  loadOrders(): void {

    this.isLoadingOrders = true;
    this.ordersError = '';

    this.adminService.getOrders().subscribe({

      next: (response) => {

        if (response.success) {
          this.orders = response.orders;
        } else {
          this.ordersError = response.message;
        }

        this.isLoadingOrders = false;
      },

      error: (error) => {

        console.error('Erreur de récupération des commandes :', error);

        this.ordersError =
          error.error?.message ||
          'Impossible de récupérer les commandes.';

        this.isLoadingOrders = false;
      }

    });
  }

  loadMessages(): void {

    this.isLoadingMessages = true;
    this.messagesError = '';

    this.adminService.getMessages().subscribe({

      next: (response) => {

        if (response.success) {
          this.messages = response.messages;
        } else {
          this.messagesError = response.message;
        }

        this.isLoadingMessages = false;
      },

      error: (error) => {

        console.error('Erreur de récupération des messages :', error);

        this.messagesError =
          error.error?.message ||
          'Impossible de récupérer les messages.';

        this.isLoadingMessages = false;
      }

    });
  }

  // Récupérer les paiements
  loadPayments(): void {

    this.isLoadingPayments = true;
    this.paymentsError = '';

    this.adminService.getPayments().subscribe({

      next: (response) => {

        if (response.success) {
          this.payments = response.payments;
        } else {
          this.paymentsError = response.message;
        }

        this.isLoadingPayments = false;
      },

      error: (error) => {

        console.error('Erreur de récupération des paiements :', error);

        this.paymentsError =
          error.error?.message ||
          'Impossible de récupérer les paiements.';

        this.isLoadingPayments = false;
      }

    });
  }


  setSection(section: AdminSection): void {
    this.activeSection = section;
  }

}
