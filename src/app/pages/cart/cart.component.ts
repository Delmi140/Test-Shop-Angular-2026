
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { combineLatest, map } from 'rxjs';

import { CartService, CartItem } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';



@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {

  cartItems$ = this.cartService.cart$;
  total$ = this.cartService.total$;
  shippingFee = this.cartService.shippingFee;

  // Calculer la réduction uniquement si le client est connecté
  discount$ = combineLatest([
    this.total$,
    this.authService.currentUser$
  ]).pipe(
    map(([subtotal, user]) =>
      user
        ? Math.round(subtotal * 5) / 100
        : 0
    )
  );

  // Calculer le total après réduction et livraison
  grandTotal$ = combineLatest([
    this.total$,
    this.discount$
  ]).pipe(
    map(([subtotal, discount]) =>
      Math.round((subtotal - discount + this.shippingFee) * 100) / 100
    )
  );

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {}

  removeFromCart(item: CartItem): void {
    this.cartService.removeFromCart(item);
  }

  continueToCheckout(): void {
    this.router.navigate(['/panier/information-contact']);
  }
}
