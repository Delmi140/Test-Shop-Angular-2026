
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-femme',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './femme.component.html',
  styleUrl: './femme.component.css'
})
export class FemmeComponent {

  constructor(private productService: ProductService) {}

  categories = [
    {
      name: 'Tout voir',
      slug: '',
      productTitle: 'Debut Sculpture T-Shirt',
      image: ''
    },
    {
      name: 'T-shirts',
      slug: 't-shirts',
      productTitle: 'Flower Cropped T-Shirt',
      image: ''
    },
    {
      name: 'Tops',
      slug: 'tops',
      productTitle: 'NavyBlue Sil Top',
      image: ''
    },
    {
      name: 'Pulls et sweats',
      slug: 'pulls',
      productTitle: 'Crewneck Sweatshirt',
      image: ''
    },
    {
      name: 'Jeans',
      slug: 'jeans',
      productTitle: 'Blue Loose-fit jeans',
      image: ''
    },
    {
      name: 'Pantalons',
      slug: 'pantalons',
      productTitle: 'Performance Woven Pant',
      image: ''
    },
    {
      name: 'Robes',
      slug: 'robes',
      productTitle: 'Pure white Milk Dress',
      image: ''
    },
    {
      name: 'Vestes',
      slug: 'vestes',
      productTitle: 'Nike Therma-FIT Swift',
      image: ''
    },
    {
      name: 'Chaussures',
      slug: 'chaussures',
      productTitle: 'High-heel sandals',
      image: ''
    },
    {
      name: 'Shorts',
      slug: 'shorts',
      productTitle: 'Cotton Nylon Short',
      image: ''
    },
    {
      name: 'Sacs',
      slug: 'sacs',
      productTitle: 'Studded mini crossbody bag',
      image: ''
    },
    {
      name: 'Accessoires',
      slug: 'accessoires',
      productTitle: 'Wide faux suede belt',
      image: ''
    }
  ];

  product170?: Product;
  product79?: Product;
  section3Products: Product[] = [];
  section5Products: Product[] = [];

  ngOnInit(): void {

    this.productService.getProducts().subscribe({

      next: (products: Product[]) => {

        this.product170 = products.find(p => String(p.id) === '170');

        this.product79 = products.find(p => String(p.id) === '79');

        const section3Ids = ['141', '78', '188', '171', '97'];

        this.section3Products = section3Ids
          .map(id => products.find(p => String(p.id) === id))
          .filter((product): product is Product => product !== undefined);

        const section5Ids = ['75', '150', '81', '91', '80'];

        this.section5Products = section5Ids
          .map(id => products.find(p => String(p.id) === id))
          .filter((product): product is Product => product !== undefined);
       

        this.categories.forEach(category => {

          const product = products.find(p =>
            (p.title ?? '').trim().toLowerCase() ===
            category.productTitle.trim().toLowerCase()
          );

          if (product) {
            category.image = product.mainImage;
          } else {
            console.warn(
              `Produit introuvable : ${category.productTitle}`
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
