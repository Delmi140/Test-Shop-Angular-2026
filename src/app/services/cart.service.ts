import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { Product } from '../models/product.model';

export interface CartSelection {
  size?: string;
  sizeGroup?: 'Homme' | 'Femme' | '';
  jacketSize?: string;
  trouserSize?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedSizeGroup?: 'Homme' | 'Femme' | '';
  selectedJacketSize?: string;
  selectedTrouserSize?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  cart$ = this.cartSubject.asObservable();

  readonly shippingFee = 7.99;

  total$ = this.cart$.pipe(
    map(items =>
      items.reduce(
        (total, item) =>
          total + item.product.price * item.quantity,
        0
      )
    )
  );

  grandTotal$ = this.total$.pipe(
    map(subtotal => subtotal + this.shippingFee)
  );

  addToCart(product: Product, selection: CartSelection = {}): void {

    const currentItems = this.cartSubject.value;

    const existingItem = currentItems.find(item =>
      item.product.id === product.id &&
      item.selectedSize === (selection.size || '') &&
      item.selectedSizeGroup === (selection.sizeGroup || '') &&
      item.selectedJacketSize === (selection.jacketSize || '') &&
      item.selectedTrouserSize === (selection.trouserSize || '')
    );

    let updatedItems: CartItem[];

    if (existingItem) {

      updatedItems = currentItems.map(item =>
        item === existingItem
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    } else {

      updatedItems = [
        ...currentItems,
        {
          product,
          quantity: 1,
          selectedSize: selection.size || '',
          selectedSizeGroup: selection.sizeGroup || '',
          selectedJacketSize: selection.jacketSize || '',
          selectedTrouserSize: selection.trouserSize || ''
        }
      ];

    }

    this.cartSubject.next(updatedItems);
  }

  removeFromCart(itemToRemove: CartItem): void {

    const updatedItems = this.cartSubject.value.filter(
      item => item !== itemToRemove
    );

    this.cartSubject.next(updatedItems);
  }

}