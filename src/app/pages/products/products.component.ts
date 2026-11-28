
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {

  products: Product[] = [];
  pageTitle = 'Tous nos produits';

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const gender = params.get('gender');

      this.productService.getProducts().subscribe({

        
        next: (data) => {

          if (gender === 'men') {

            this.products = data.filter(
              product => product.gender.toLowerCase() === 'male'
            );

            this.pageTitle = 'Collection Homme';

          } else if (gender === 'women') {

            this.products = data.filter(
              product => product.gender.toLowerCase() === 'female'
            );

            this.pageTitle = 'Collection Femme';

          } else if (gender === 'unisex') {

            this.products = data.filter(
              product => product.gender.toLowerCase() === 'unisex'
            );

            this.pageTitle = 'Collection Unisexe';

          } else {

            this.products = data;
            this.pageTitle = 'Tous nos produits';

          }

          console.log('Produits affichés :', this.products);

        },


        error: (error) => {
          console.error('Erreur de chargement des produits :', error);
        }

      });

    });

  }
}

