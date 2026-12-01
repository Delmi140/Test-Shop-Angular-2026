
import { Component, OnInit } from '@angular/core';

import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { CommonModule } from '@angular/common';

import { Product } from './models/product.model';
import { ProductService } from './services/product.service';

type Category = {
  name: string;
  slug: string;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  title = 'my-shop-angular-2026';

  // Images du menu Homme
  hommeLeftImage = '';
  hommeRightImage = '';

  // Images du menu Femme
  femmeLeftImage = '';
  femmeRightImage = '';

  // Menu actuellement ouvert
  activeMenu: 'homme' | 'femme' | null = null;

  // Catégories Homme
  hommeCategories: Category[] = [
    { name: 'T-shirts', slug: 't-shirts' },
    { name: 'Pulls et sweats', slug: 'pulls' },
    { name: 'Jeans', slug: 'jeans' },
    { name: 'Pantalons', slug: 'pantalons' },
    { name: 'Costumes', slug: 'costumes' },
    { name: 'Vestes', slug: 'vestes' },
    { name: 'Chaussures', slug: 'chaussures' },
    { name: 'Shorts', slug: 'shorts' },
    { name: 'Sacs', slug: 'sacs' },
    { name: 'Accessoires', slug: 'accessoires' }
  ];

  // Catégories Femme
  femmeCategories: Category[] = [
    { name: 'T-shirts', slug: 't-shirts' },
    { name: 'Tops', slug: 'tops' },
    { name: 'Pulls et sweats', slug: 'pulls' },
    { name: 'Jeans', slug: 'jeans' },
    { name: 'Pantalons', slug: 'pantalons' },
    { name: 'Robes', slug: 'robes' },
    { name: 'Vestes', slug: 'vestes' },
    { name: 'Chaussures', slug: 'chaussures' },
    { name: 'Sacs', slug: 'sacs' },
    { name: 'Accessoires', slug: 'accessoires' }
  ];

  constructor(
    private productService: ProductService
  ) {}

  ngOnInit(): void {

    this.productService.getProducts().subscribe({

      next: (products: Product[]) => {

        // Images Homme : IDs 85 et 115
        const hommeProduct85 = products.find(
          product => String(product.id) === '85'
        );

        const hommeProduct115 = products.find(
          product => String(product.id) === '115'
        );

        if (hommeProduct85) {
          this.hommeLeftImage = hommeProduct85.mainImage;
        } else {
          console.warn('Produit Homme ID 85 introuvable');
        }

        if (hommeProduct115) {
          this.hommeRightImage = hommeProduct115.mainImage;
        } else {
          console.warn('Produit Homme ID 115 introuvable');
        }

        // Images Femme : IDs 153 et 103
        const femmeProduct153 = products.find(
          product => String(product.id) === '153'
        );

        const femmeProduct79 = products.find(
          product => String(product.id) === '79'
        );

        if (femmeProduct153) {
          this.femmeLeftImage = femmeProduct153.mainImage;
        } else {
          console.warn('Produit Femme ID 153 introuvable');
        }

        if (femmeProduct79) {
          this.femmeRightImage = femmeProduct79.mainImage;
        } else {
          console.warn('Produit Femme ID 79 introuvable');
        }

      },

      error: (error) => {
        console.error(
          'Erreur de chargement des produits :',
          error
        );
      }

    });

  }

  openHommeMenu(): void {
    this.activeMenu = 'homme';
  }

  openFemmeMenu(): void {
    this.activeMenu = 'femme';
  }

  closeMenus(): void {
    this.activeMenu = null;
  }

}
