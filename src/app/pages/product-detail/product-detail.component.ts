
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

import { SizeGuideWomenTopsComponent } from '../../components/size-guides/size-guide-women-tops/size-guide-women-tops.component';
import { SizeGuideMenTopsComponent } from '../../components/size-guides/size-guide-men-tops/size-guide-men-tops.component';
import { SizeGuideUnisexTopsComponent } from '../../components/size-guides/size-guide-unisex-tops/size-guide-unisex-tops.component';
import { SizeGuideWomenBottomsComponent } from '../../components/size-guides/size-guide-women-bottoms/size-guide-women-bottoms.component';
import { SizeGuideMenBottomsComponent } from '../../components/size-guides/size-guide-men-bottoms/size-guide-men-bottoms.component';
import { SizeGuideUnisexBottomsComponent } from '../../components/size-guides/size-guide-unisex-bottoms/size-guide-unisex-bottoms.component';
import { SizeGuideWomenJeansComponent } from '../../components/size-guides/size-guide-women-jeans/size-guide-women-jeans.component';
import { SizeGuideMenJeansComponent } from '../../components/size-guides/size-guide-men-jeans/size-guide-men-jeans.component';
import { SizeGuideUnisexJeansComponent } from '../../components/size-guides/size-guide-unisex-jeans/size-guide-unisex-jeans.component';
import { SizeGuideSuitsComponent } from '../../components/size-guides/size-guide-suits/size-guide-suits.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, SizeGuideWomenTopsComponent, SizeGuideMenTopsComponent,SizeGuideUnisexTopsComponent,SizeGuideWomenBottomsComponent, SizeGuideMenBottomsComponent, SizeGuideUnisexBottomsComponent, SizeGuideWomenJeansComponent, SizeGuideMenJeansComponent, SizeGuideUnisexJeansComponent, SizeGuideSuitsComponent],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {

  product: Product | null = null;

  selectedImage = '';

  isSizeGuideModalOpen = false;

  selectedSize = '';
  selectedSizeGroup: 'Homme' | 'Femme' | '' = '';

  selectedJacketSize = '';
  selectedTrouserSize = '';

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private cartService: CartService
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

            this.selectedSize = '';
            this.selectedSizeGroup = '';
            this.selectedJacketSize = '';
            this.selectedTrouserSize = '';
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

  addToCart(): void {
    if (!this.product || !this.canAddToCart) {
      return;
    }

    const sizeToAdd =
      this.product.sizes?.length === 1 &&
      this.product.sizes[0].trim().toLowerCase() === 'taille unique'
        ? this.product.sizes[0]
        : this.selectedSize;

    this.cartService.addToCart(this.product, {
      size: sizeToAdd,
      sizeGroup: this.selectedSizeGroup,
      jacketSize: this.selectedJacketSize,
      trouserSize: this.selectedTrouserSize
    });

    alert('Produit ajouté au panier !');
  }

  selectImage(image: string): void {
    this.selectedImage = image;
  }

  get showWomenTopSizeGuide(): boolean {
    if (!this.product) {
      return false;
    }

    const gender = this.product.gender.trim().toLowerCase();
    const type = this.product.type.trim().toLowerCase();

    return gender === 'female' &&
      ['shirt', 'jacket', 'top', 'dress', 'hoodie'].includes(type);
  }

  get showMenTopSizeGuide(): boolean {
    if (!this.product) {
      return false;
    }

    const gender = this.product.gender.trim().toLowerCase();
    const type = this.product.type.trim().toLowerCase();

    return gender === 'male' &&
      ['shirt', 'top', 'hoodie', 'jacket'].includes(type);
  }

  get showUnisexTopSizeGuide(): boolean {
    if (!this.product) {
      return false;
    }

    const gender = this.product.gender.trim().toLowerCase();
    const type = this.product.type.trim().toLowerCase();

    return gender === 'unisex' &&
      ['shirt', 'top', 'hoodie', 'jacket'].includes(type);
  }

  get showWomenBottomsSizeGuide(): boolean {
    if (!this.product) {
      return false;
    }

    const gender = this.product.gender.trim().toLowerCase();
    const type = this.product.type.trim().toLowerCase();

    return gender === 'female' &&
      ['trouser', 'short'].includes(type);
  }

  get showMenBottomsSizeGuide(): boolean {
    if (!this.product) {
      return false;
    }

    const gender = this.product.gender.trim().toLowerCase();
    const type = this.product.type.trim().toLowerCase();

    return gender === 'male' &&
      ['trouser', 'short'].includes(type);
  }

  get showUnisexBottomsSizeGuide(): boolean {
    if (!this.product) {
      return false;
    }

    const gender = this.product.gender.trim().toLowerCase();
    const type = this.product.type.trim().toLowerCase();

    return gender === 'unisex' &&
      ['trouser', 'short'].includes(type);
  }

  get showWomenJeansSizeGuide(): boolean {
    if (!this.product) {
      return false;
    }

    const gender = this.product.gender.trim().toLowerCase();
    const type = this.product.type.trim().toLowerCase();

    return gender === 'female' && type === 'jeans';
  }

  get showMenJeansSizeGuide(): boolean {
    if (!this.product) {
      return false;
    }

    const gender = this.product.gender.trim().toLowerCase();
    const type = this.product.type.trim().toLowerCase();

    return gender === 'male' && type === 'jeans';
  }

  get showUnisexJeansSizeGuide(): boolean {
    if (!this.product) {
      return false;
    }

    const gender = this.product.gender.trim().toLowerCase();
    const type = this.product.type.trim().toLowerCase();

    return gender === 'unisex' && type === 'jeans';
  }

  get showSuitsSizeGuide(): boolean {
    if (!this.product) {
      return false;
    }

    const gender = this.product.gender.trim().toLowerCase();
    const type = this.product.type.trim().toLowerCase();

    return type === 'suit' &&
      (gender === 'male' || gender === 'unisex');
  }


  get breadcrumbCategory(): { slug: string; label: string } {
    if (!this.product) {
      return { slug: '', label: 'Produits' };
    }

    const type = this.product.type.trim().toLowerCase();

    const categories: Record<string, { slug: string; label: string }> = {
      shirt: { slug: 't-shirts', label: 'T-shirts' },
      top: { slug: 'tops', label: 'Tops' },
      hoodie: { slug: 'pulls', label: 'Pulls et sweats' },
      jeans: { slug: 'jeans', label: 'Jeans' },
      trouser: { slug: 'pantalons', label: 'Pantalons' },
      suit: { slug: 'costumes', label: 'Costumes' },
      dress: { slug: 'robes', label: 'Robes' },
      jacket: { slug: 'vestes', label: 'Vestes' },
      shoe: { slug: 'chaussures', label: 'Chaussures' },
      short: { slug: 'shorts', label: 'Shorts' },
      bag: { slug: 'sacs', label: 'Sacs' },
      hat: { slug: 'accessoires', label: 'Accessoires' },
      belt: { slug: 'accessoires', label: 'Accessoires' },
      socks: { slug: 'accessoires', label: 'Accessoires' }
    };

    return categories[type] ?? { slug: '', label: 'Produits' };
  }

  get breadcrumbGenderLabel(): string {
    if (!this.product) {
      return '';
    }

    return this.product.gender.trim().toLowerCase() === 'female'
      ? 'femme'
      : 'homme';
  }

  get breadcrumbQueryParams(): { gender: string; category: string } {
    return {
      gender: this.breadcrumbGenderLabel === 'femme'
        ? 'female,unisex'
        : 'male,unisex',
      category: this.breadcrumbCategory.slug
    };
  }


  openSizeGuide(): void {
    if (
      this.showWomenTopSizeGuide ||
      this.showMenTopSizeGuide ||
      this.showUnisexTopSizeGuide ||
      this.showWomenBottomsSizeGuide ||
      this.showMenBottomsSizeGuide ||
      this.showUnisexBottomsSizeGuide ||
      this.showWomenJeansSizeGuide ||
      this.showMenJeansSizeGuide ||
      this.showUnisexJeansSizeGuide ||
      this.showSuitsSizeGuide
    ) {
      this.isSizeGuideModalOpen = true;
    }
  }


  closeSizeGuide(): void {
    this.isSizeGuideModalOpen = false;
  }



  selectSize(size: string): void {
    this.selectedSize = size;
    this.selectedSizeGroup = '';
  }

  selectGenderSize(size: string, group: 'Homme' | 'Femme'): void {
    this.selectedSize = size;
    this.selectedSizeGroup = group;
  }

  selectJacketSize(size: string): void {
    this.selectedJacketSize = size;
  }

  selectTrouserSize(size: string): void {
    this.selectedTrouserSize = size;
  }

  get canAddToCart(): boolean {
    if (!this.product) {
      return false;
    }

    // Costumes : une taille de veste et une taille de pantalon
    if (this.product.jacketSizes?.length || this.product.trouserSizes?.length) {
      return (
        (!this.product.jacketSizes?.length || !!this.selectedJacketSize) &&
        (!this.product.trouserSizes?.length || !!this.selectedTrouserSize)
      );
    }

    // Jeans avec tailles Homme et Femme : une seule taille à choisir
    if (this.product.menSizes?.length || this.product.womenSizes?.length) {
      return !!this.selectedSize;
    }

    // Produits avec tailles classiques
    if (this.product.sizes?.length) {

      // Taille unique : aucune sélection nécessaire
      if (
        this.product.sizes.length === 1 &&
        this.product.sizes[0].trim().toLowerCase() === 'taille unique'
      ) {
        return true;
      }

      return !!this.selectedSize;
    }

    // Produits sans taille à sélectionner
    return true;
  }



}
