
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})

export class ProductsComponent implements OnInit {

  products: Product[] = [];
  pageTitle = 'Tous nos produits';

  // Correspondance entre les catégories et les valeurs du JSON
  categories = [
    { slug: 't-shirts', types: ['shirt'] },
    { slug: 'tops', types: ['top'] },
    { slug: 'pulls', types: ['hoodie'] },
    { slug: 'jeans', types: ['jeans'] },
    { slug: 'pantalons', types: ['trouser'] },
    { slug: 'costumes', types: ['suit'] },
    { slug: 'robes', types: ['dress'] },
    { slug: 'vestes', types: ['jacket'] },
    { slug: 'chaussures', types: ['shoe'] },
    { slug: 'shorts', types: ['short'] },
    { slug: 'sacs', types: ['bag'] },
    { slug: 'accessoires', types: ['hat', 'belt', 'socks'] }
  ];

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  
  ngOnInit(): void {

    this.productService.getProducts().subscribe({

      next: (data) => {

        this.route.queryParamMap.subscribe(params => {

          const genderParam = params.get('gender');
          const categoryParam = params.get('category');
          const typesParam = params.get('types');
          const excludeParam = params.get('exclude');

          const genders = genderParam
            ? genderParam.split(',').map(g => g.trim().toLowerCase())
            : [];

          const includedTypes = typesParam
            ? typesParam.split(',').map(t => t.trim().toLowerCase())
            : [];

          const excludedTypes = excludeParam
            ? excludeParam.split(',').map(t => t.trim().toLowerCase())
            : [];

          this.products = data.filter(product => {

            const productGender = (product.gender ?? '')
              .trim()
              .toLowerCase();

            const productType = (product.type ?? '')
              .trim()
              .toLowerCase();

            const genderMatch =
              genders.length === 0 || genders.includes(productGender);

            const category = this.categories
              .find(c => c.slug === categoryParam);

            const categoryMatch = includedTypes.length > 0
              ? includedTypes.includes(productType)
              : (
                  !categoryParam ||
                  (category?.types.includes(productType) ?? false)
                );

            const excludedTypeMatch = !excludedTypes.includes(productType);

            return genderMatch && categoryMatch && excludedTypeMatch;

          });

          console.log('Produits affichés :', this.products);

        });

      },

      error: (error) => {
        console.error('Erreur de chargement des produits :', error);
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

