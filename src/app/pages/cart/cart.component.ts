
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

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

  constructor(private cartService: CartService) {}

  removeFromCart(productId: string): void {
    this.cartService.removeFromCart(productId);
  }
}
