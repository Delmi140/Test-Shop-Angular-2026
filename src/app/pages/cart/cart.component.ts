

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { CartService } from '../../services/cart.service';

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
  grandTotal$ = this.cartService.grandTotal$;
  shippingFee = this.cartService.shippingFee;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  removeFromCart(productId: string): void {
    this.cartService.removeFromCart(productId);
  }

  continueToCheckout(): void {
    this.router.navigate(['/panier/information-contact']);
  }
}
