
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { firstValueFrom, BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

import { CartService } from '../../services/cart.service';
import { CheckoutService } from '../../services/checkout.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-checkout-information',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout-information.component.html',
  styleUrl: './checkout-information.component.css'
})
export class CheckoutInformationComponent implements OnInit {

  cartItems$ = this.cartService.cart$;
  total$ = this.cartService.total$;

  shippingFee = this.cartService.shippingFee;

  private loginStatusSubject = new BehaviorSubject<boolean>(false);

  discount$!: Observable<number>;
  grandTotal$!: Observable<number>;

  isLoading = false;
  isProfileLoading = true;

  isLoggedIn = false;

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
  private checkoutService: CheckoutService,
  private authService: AuthService
  ) {

    // Réduction de 5 % pour les clients connectés
    this.discount$ = combineLatest([
      this.total$,
      this.loginStatusSubject
    ]).pipe(
      map(([subtotal, isLoggedIn]) =>
        isLoggedIn
          ? Math.round(subtotal * 5) / 100
          : 0
      )
    );

    // Total avec réduction et livraison
    this.grandTotal$ = combineLatest([
      this.total$,
      this.discount$
    ]).pipe(
      map(([subtotal, discount]) =>
        Math.round((subtotal - discount + this.shippingFee) * 100) / 100
      )
    );

  }

  // Récupérer les informations du client connecté
  ngOnInit(): void {

    this.authService.getProfile().subscribe({

      next: response => {

        if (response.success && response.user) {

          this.isLoggedIn = true;

          this.customer.firstName = response.user.firstName;
          this.customer.lastName = response.user.lastName;
          this.customer.email = response.user.email;
          this.customer.phone = response.user.phone || '';
          this.customer.address = response.user.address || '';
          this.customer.city = response.user.city || '';
          this.customer.postalCode = response.user.postalCode || '';
          this.customer.country = response.user.country || 'France';

        }

        this.loginStatusSubject.next(this.isLoggedIn);

        this.isProfileLoading = false;

      },

      error: error => {

        // Un visiteur non connecté peut continuer sa commande
        if (error instanceof HttpErrorResponse && error.status === 401) {
          this.isLoggedIn = false;
          this.loginStatusSubject.next(false);
        } else {
          console.error(
            'Erreur lors de la récupération du profil :',
            error
          );
        }


        this.isProfileLoading = false;

      }

    });

  }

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

      // 2. Vérifier la session avant de créer la commande
      try {

        const sessionResponse = await firstValueFrom(
          this.authService.checkSession()
        );

        this.isLoggedIn = sessionResponse.success && !!sessionResponse.user;
        this.loginStatusSubject.next(this.isLoggedIn);

      } catch (error) {

        if (error instanceof HttpErrorResponse && error.status === 401) {
          this.isLoggedIn = false;
          this.loginStatusSubject.next(false);
        } else {
          throw error;
        }

      }

      let orderResponse;

      // 3. Créer ou retrouver le client
      if (this.isLoggedIn) {

        // Mettre à jour les coordonnées du client connecté
        const customerResponse = await firstValueFrom(
          this.checkoutService.createCustomer(this.customer)
        );

        if (!customerResponse.success) {
          throw new Error(
            customerResponse.message || 'Impossible de mettre à jour vos coordonnées.'
          );
        }

        // Créer la commande associée au compte connecté
        orderResponse = await firstValueFrom(
          this.checkoutService.createOrder(totalAmount)
        );

      } else {

        // Client invité : enregistrer ou retrouver ses coordonnées
        const customerResponse = await firstValueFrom(
          this.checkoutService.createCustomer(this.customer)
        );

        if (!customerResponse.success || !customerResponse.customerId) {
          throw new Error(
            customerResponse.message || 'Impossible d’enregistrer le client.'
          );
        }

        // Créer la commande du client invité
        orderResponse = await firstValueFrom(
          this.checkoutService.createOrder(
            totalAmount,
            customerResponse.customerId
          )
        );

      }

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
        quantity: item.quantity,

        selectedSize: item.selectedSize || '',
        selectedSizeGroup: item.selectedSizeGroup ?? '',
        selectedJacketSize: item.selectedJacketSize || '',
        selectedTrouserSize: item.selectedTrouserSize || '',

        productColors: item.product.colors?.length
          ? item.product.colors
          : item.product.color
            ? [{
                name: item.product.color,
                hex: item.product.colorHex || '#ffffff'
              }]
            : []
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
