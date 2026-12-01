
import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { Product } from '../models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  // Observable partagé avec les composants
  cart$ = this.cartSubject.asObservable();

  // Calcul du montant total du panier
  total$ = this.cart$.pipe(
    map(items =>
      items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      )
    )
  );

  addToCart(product: Product): void {
    const currentItems = this.cartSubject.value;

    const existingItem = currentItems.find(
      item => item.product.id === product.id
    );

    let updatedItems: CartItem[];

    if (existingItem) {
      updatedItems = currentItems.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedItems = [
        ...currentItems,
        { product, quantity: 1 }
      ];
    }

    this.cartSubject.next(updatedItems);
  }

  removeFromCart(productId: string): void {
    const updatedItems = this.cartSubject.value.filter(
      item => item.product.id !== productId
    );

    this.cartSubject.next(updatedItems);
  }
}

