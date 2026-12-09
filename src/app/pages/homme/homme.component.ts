

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-homme',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './homme.component.html',
  styleUrl: './homme.component.css'
})
export class HommeComponent implements OnInit {

  constructor(private productService: ProductService) {}

  categories = [
    {
      name: 'Tout voir',
      slug: '',
      productTitle: 'Numeric Coaches Jacket',
      image: ''
    },
    {
      name: 'T-shirts',
      slug: 't-shirts',
      productTitle: 'Graphic Vintage T-Shirt',
      image: ''
    },
    {
      name: 'Pulls et sweats',
      slug: 'pulls',
      productTitle: 'French Terry Hoodie',
      image: ''
    },
    {
      name: 'Jeans',
      slug: 'jeans',
      productId: '119',
      image: ''
    },
    {
      name: 'Pantalons',
      slug: 'pantalons',
      productTitle: 'Numeric Standard Pant',
      image: ''
    },
    {
      name: 'Costumes',
      slug: 'costumes',
      productId: '122',
      image: ''
    },
    {
      name: 'Vestes',
      slug: 'vestes',
      productTitle: 'Retro Nuptse Jacket',
      image: ''
    },
    {
      name: 'Chaussures',
      slug: 'chaussures',
      productTitle: 'Air Jordan 1 Low',
      image: ''
    },
    {
      name: 'Shorts',
      slug: 'shorts',
      productTitle: 'Classic Flow Short',
      image: ''
    },
    {
      name: 'Sacs',
      slug: 'sacs',
      productTitle: 'Nike Varsity Backpack',
      image: ''
    },
    {
      name: 'Accessoires',
      slug: 'accessoires',
      productTitle: 'Baseball Cap',
      image: ''
    }
  ];

  product158?: Product;
  product160?: Product;
  section3Products: Product[] = [];
  section5Products: Product[] = [];

  ngOnInit(): void {

    this.productService.getProducts().subscribe({

      next: (products: Product[]) => {

        this.product158 = products.find(p => String(p.id) === '158');

        this.product160 = products.find(p => String(p.id) === '160');

        const section3Ids = ['53', '157', '69', '15', '177'];

        this.section3Products = section3Ids
          .map(id => products.find(p => String(p.id) === id))
          .filter((product): product is Product => product !== undefined);

        const section5Ids = ['107', '3', '18', '145', '105'];

        this.section5Products = section5Ids
          .map(id => products.find(p => String(p.id) === id))
          .filter((product): product is Product => product !== undefined);

        this.categories.forEach(category => {

          const product = products.find(p => {

            if (category.productId) {
              return String(p.id) === category.productId;
            }

            return (p.title ?? '').trim().toLowerCase() ===
              category.productTitle?.trim().toLowerCase();

          });

          if (product) {
            category.image = product.mainImage;
          } else {
            console.warn(
              `Produit introuvable pour la catégorie : ${category.name}`
            );
          }

        });

      },

      error: (error) => {
        console.error(
          'Erreur de chargement des produits :',
          error
        );
      }

    });

  }

  createSlug(title: string): string {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

}
