
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {

  product: Product | null = null;

  selectedImage = '';

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const productId = params.get('id');

      if (!productId) {
        return;
      }

      this.productService.getProducts().subscribe({

        next: (products) => {

          this.product = products.find(
            product => String(product.id) === productId
          ) ?? null;

          if (this.product) {
            this.selectedImage = this.product.mainImage;
          }

        },

        error: (error) => {
          console.error(
            'Erreur de chargement du produit :',
            error
          );
        }

      });

    });

  }

  selectImage(image: string): void {
    this.selectedImage = image;
  }

}
