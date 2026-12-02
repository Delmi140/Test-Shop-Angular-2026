
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { firstValueFrom } from 'rxjs';

import { CartService } from '../../services/cart.service';
import { CheckoutService } from '../../services/checkout.service';

@Component({
  selector: 'app-checkout-information',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout-information.component.html',
  styleUrl: './checkout-information.component.css'
})
export class CheckoutInformationComponent {

  cartItems$ = this.cartService.cart$;
  total$ = this.cartService.total$;

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  orderNumber = '';

  customer = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'France',
    deliveryInstructions: ''
  };

  constructor(
    private cartService: CartService,
    private checkoutService: CheckoutService
  ) {}

  async submitForm(): Promise<void> {

    if (this.isLoading) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = true;

    try {

      // 1. Récupérer le panier
      const cartItems = await firstValueFrom(this.cartItems$);
      const totalAmount = await firstValueFrom(this.total$);

      if (cartItems.length === 0) {
        throw new Error('Votre panier est vide.');
      }

      // 2. Enregistrer le client
      const customerResponse = await firstValueFrom(
        this.checkoutService.createCustomer(this.customer)
      );

      if (!customerResponse.success || !customerResponse.customerId) {
        throw new Error(
          customerResponse.message || 'Impossible d’enregistrer le client.'
        );
      }

      // 3. Créer la commande
      const orderResponse = await firstValueFrom(
        this.checkoutService.createOrder(
          customerResponse.customerId,
          totalAmount
        )
      );

      if (
        !orderResponse.success ||
        !orderResponse.orderId ||
        !orderResponse.orderNumber
      ) {
        throw new Error(
          orderResponse.message || 'Impossible de créer la commande.'
        );
      }

      this.orderNumber = orderResponse.orderNumber;

      // 4. Préparer les produits
      const items = cartItems.map(item => ({
        productId: String(item.product.id),
        title: item.product.title,
        image: item.product.mainImage || null,
        price: item.product.price,
        quantity: item.quantity
      }));

      // 5. Enregistrer les produits dans la commande
      const itemsResponse = await firstValueFrom(
        this.checkoutService.addOrderItems(
          orderResponse.orderId,
          items
        )
      );

      if (!itemsResponse.success) {
        throw new Error(
          itemsResponse.message || 'Impossible d’enregistrer les produits.'
        );
      }

      // 6. Créer la session de paiement Stripe
      const stripeResponse = await firstValueFrom(
        this.checkoutService.createStripeCheckoutSession(
          orderResponse.orderId
        )
      );

      if (!stripeResponse.success || !stripeResponse.checkoutUrl) {
        throw new Error(
          stripeResponse.message || 'Impossible de créer la session Stripe.'
        );
      }

      // 7. Rediriger le client vers Stripe
      window.location.href = stripeResponse.checkoutUrl;

    } catch (error: unknown) {

      console.error('Erreur lors du paiement :', error);

      this.errorMessage = error instanceof Error
        ? error.message
        : 'Une erreur est survenue lors de la préparation du paiement.';

    } finally {

      this.isLoading = false;

    }
  }
}
