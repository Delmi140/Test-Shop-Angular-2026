
import { Component, OnInit, HostListener } from '@angular/core';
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
  filteredProducts: Product[] = [];

  // Gestion des menus de filtres
  isSizeFilterOpen = false;
  isColorFilterOpen = false;
  isPriceFilterOpen = false;

  isAllFiltersOpen = false;
  isModalSizeOpen = false;
  isModalColorOpen = false;
  isModalPriceOpen = false;
  isModalGenderOpen = false;
  isModalCategoryOpen = false;

  isGenderFilterOpen = false;
  selectedGender = '';
  appliedGender = '';

  // Filtre Catégorie
  isCategoryFilterOpen = false;
  selectedCategories: string[] = [];
  appliedCategories: string[] = [];
  showCategoryFilter = false;

  // Tailles sélectionnées
  selectedSizes: string[] = [];

  // Tailles sélectionnées pour les costumes
  selectedJacketSizes: string[] = [];
  selectedTrouserSizes: string[] = [];

  // Tailles de costumes appliquées
  appliedJacketSizes: string[] = [];
  appliedTrouserSizes: string[] = [];

  // Tailles disponibles pour les costumes
  availableJacketSizes: string[] = [];
  availableTrouserSizes: string[] = [];

  // Couleurs sélectionnées
  selectedColors: string[] = [];

  // Sauvegarde des filtres appliqués
  appliedSizes: string[] = [];
  appliedColors: string[] = [];
  appliedMinPrice = 0;
  appliedMaxPrice = 0;

  // Prix sélectionnés
  minPrice = 0;
  maxPrice = 0;
  selectedMinPrice = 0;
  selectedMaxPrice = 0;

  // Options disponibles dans les produits affichés
  availableSizes: string[] = [];
  availableColors: {
    name: string;
    hex: string;
    colors?: { name: string; hex: string }[];
  }[] = [];

  isRelevanceMenuOpen = false;
  selectedSort = 'relevance';

  get appliedSizeCount(): number {
    return this.appliedSizes.length +
          this.appliedJacketSizes.length +
          this.appliedTrouserSizes.length;
  }

  get isPriceFilterApplied(): boolean {
    return this.appliedMinPrice !== this.minPrice ||
          this.appliedMaxPrice !== this.maxPrice;
  }


  pageTitle = 'Tous nos produits';

  breadcrumbGender = '';
  breadcrumbCategory = '';
  breadcrumbGenderParam = '';

  showGenderFilter = false;

  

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

          this.updatePageTitle(genderParam, categoryParam, typesParam);

          this.showGenderFilter =
            !genderParam &&
            !categoryParam &&
            !typesParam &&
            !excludeParam;

          this.showCategoryFilter =
            (!genderParam || genderParam === 'female,unisex' || genderParam === 'male,unisex') &&
            !categoryParam &&
            !typesParam &&
            !excludeParam;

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

          this.filteredProducts = [...this.products];

          this.updateAvailableFilters();

          this.updatePriceRange();

        });

      },

      error: (error) => {
        console.error('Erreur de chargement des produits :', error);
      }

    });

  }

  toggleSizeFilter(): void {
    this.isSizeFilterOpen = !this.isSizeFilterOpen;
    this.isColorFilterOpen = false;
    this.isPriceFilterOpen = false;
    this.isRelevanceMenuOpen = false;
    this.isGenderFilterOpen = false;
    this.isCategoryFilterOpen = false;
  }

  toggleColorFilter(): void {
    this.isColorFilterOpen = !this.isColorFilterOpen;
    this.isSizeFilterOpen = false;
    this.isPriceFilterOpen = false;
    this.isRelevanceMenuOpen = false;
    this.isGenderFilterOpen = false;
    this.isCategoryFilterOpen = false;
  }

  togglePriceFilter(): void {
    this.isPriceFilterOpen = !this.isPriceFilterOpen;
    this.isSizeFilterOpen = false;
    this.isColorFilterOpen = false;
    this.isRelevanceMenuOpen = false;
    this.isGenderFilterOpen = false;
    this.isCategoryFilterOpen = false;
  }

  closeFilters(): void {
    this.isGenderFilterOpen = false;
    this.isCategoryFilterOpen = false;
    this.isSizeFilterOpen = false;
    this.isColorFilterOpen = false;
    this.isPriceFilterOpen = false;
    this.isRelevanceMenuOpen = false;
    this.isAllFiltersOpen = false;
  }

  toggleSizeSelection(size: string): void {
    if (this.selectedSizes.includes(size)) {
      this.selectedSizes = this.selectedSizes.filter(s => s !== size);
    } else {
      this.selectedSizes = [...this.selectedSizes, size];
    }
  }

  toggleColorSelection(color: string): void {
    if (this.selectedColors.includes(color)) {
      this.selectedColors = this.selectedColors.filter(c => c !== color);
    } else {
      this.selectedColors = [...this.selectedColors, color];
    }
  }

  // Sélection des tailles de veste
  toggleJacketSizeSelection(size: string): void {
    if (this.selectedJacketSizes.includes(size)) {
      this.selectedJacketSizes =
        this.selectedJacketSizes.filter(s => s !== size);
    } else {
      this.selectedJacketSizes = [
        ...this.selectedJacketSizes,
        size
      ];
    }
  }

  // Sélection des tailles de pantalon
  toggleTrouserSizeSelection(size: string): void {
    if (this.selectedTrouserSizes.includes(size)) {
      this.selectedTrouserSizes =
        this.selectedTrouserSizes.filter(s => s !== size);
    } else {
      this.selectedTrouserSizes = [
        ...this.selectedTrouserSizes,
        size
      ];
    }
  }

  
  applyFilters(): void {

    // Sauvegarder les filtres validés
    this.appliedGender = this.selectedGender;
    this.appliedCategories = [...this.selectedCategories];
    this.appliedSizes = [...this.selectedSizes];
    this.appliedColors = [...this.selectedColors];
    this.appliedJacketSizes = [...this.selectedJacketSizes];
    this.appliedTrouserSizes = [...this.selectedTrouserSizes];

    this.appliedMinPrice = this.selectedMinPrice;
    this.appliedMaxPrice = this.selectedMaxPrice;

    this.filteredProducts = this.products.filter(product => {

      const productGender = product.gender?.trim().toLowerCase();

      const genderMatch =
        this.appliedGender === '' ||
        productGender === 'unisex' ||
        productGender === this.appliedGender;

      const productType = product.type?.trim().toLowerCase() ?? '';

      const categoryMatch =
        this.appliedCategories.length === 0 ||
        this.appliedCategories.some(categorySlug => {
          const category = this.categories.find(
            item => item.slug === categorySlug
          );

          return category?.types.includes(productType) ?? false;
        });

      // Filtre des tailles classiques
      const sizeMatch =
        this.appliedSizes.length === 0 ||
        this.appliedSizes.some(size =>
          product.sizes?.includes(size)
        );

      // Filtre des tailles de veste
      const jacketSizeMatch =
        this.appliedJacketSizes.length === 0 ||
        (
          product.type?.trim().toLowerCase() === 'suit' &&
          this.appliedJacketSizes.some(size =>
            product.jacketSizes?.includes(size)
          )
        );

      // Filtre des tailles de pantalon
      const trouserSizeMatch =
        this.appliedTrouserSizes.length === 0 ||
        (
          product.type?.trim().toLowerCase() === 'suit' &&
          this.appliedTrouserSizes.some(size =>
            product.trouserSizes?.includes(size)
          )
        );

      // Filtre des couleurs
      const productColorKey = product.colors?.length
        ? product.colors.map(color => color.name).join(' / ')
        : (product.color ?? '');

      const colorMatch =
        this.appliedColors.length === 0 ||
        this.appliedColors.includes(productColorKey);

      // Filtre des prix
      const priceMatch =
        product.price >= this.appliedMinPrice &&
        product.price <= this.appliedMaxPrice;

      return (
        genderMatch &&
        categoryMatch &&
        sizeMatch &&
        jacketSizeMatch &&
        trouserSizeMatch &&
        colorMatch &&
        priceMatch
      );
    });

    this.sortProducts();

    this.closeFilters();
  }


  cancelFilters(): void {
    this.selectedGender = this.appliedGender;
    this.selectedCategories = [...this.appliedCategories];
    this.selectedSizes = [...this.appliedSizes];
    this.selectedColors = [...this.appliedColors];

    this.selectedJacketSizes = [...this.appliedJacketSizes];
    this.selectedTrouserSizes = [...this.appliedTrouserSizes];

    this.selectedMinPrice = this.appliedMinPrice;
    this.selectedMaxPrice = this.appliedMaxPrice;

    this.closeFilters();
  }

  updatePriceRange(): void {
    if (this.products.length === 0) {
      this.minPrice = 0;
      this.maxPrice = 0;
      this.selectedMinPrice = 0;
      this.selectedMaxPrice = 0;
      this.appliedMinPrice = 0;
      this.appliedMaxPrice = 0;
      return;
    }

    const prices = this.products.map(product => product.price);

    this.minPrice = Math.min(...prices);
    this.maxPrice = Math.max(...prices);

    this.selectedMinPrice = this.minPrice;
    this.selectedMaxPrice = this.maxPrice;
    this.appliedMinPrice = this.minPrice;
    this.appliedMaxPrice = this.maxPrice;
  }

  updateAvailableFilters(): void {

    // Tailles disponibles classées de la plus petite à la plus grande
    const sizeOrder = [
      
      'XS',
      'S',
      'M',
      'L',
      'XL',
      'XXL'
      
    ];

    // Récupérer toutes les tailles disponibles
    this.availableSizes = [
      ...new Set(
        this.products.flatMap(product => product.sizes ?? [])
      )
    ].sort((a, b) => {

      const indexA = sizeOrder.indexOf(a.toUpperCase());
      const indexB = sizeOrder.indexOf(b.toUpperCase());

      // Tailles connues : classement alphabétique personnalisé
      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      }

      // Tailles non répertoriées : classement alphabétique
      if (indexA === -1 && indexB === -1) {
        return a.localeCompare(b);
      }

      return indexA === -1 ? 1 : -1;
    });

    // Récupérer les groupes de couleurs disponibles
    const colors = this.products.flatMap(product => {

      // Nouveau format : plusieurs couleurs
      if (product.colors && product.colors.length > 0) {
        const productColors = product.colors;

        return [{
          name: productColors.map(color => color.name).join(' / '),
          hex: productColors[0].hex,
          colors: productColors
        }];
      }

      // Ancien format : une seule couleur
      if (product.color && product.colorHex) {
        return [{
          name: product.color,
          hex: product.colorHex,
          colors: [{
            name: product.color,
            hex: product.colorHex
          }]
        }];
      }

      return [];
    });

    // Supprimer les groupes en double
    this.availableColors = Array.from(
      new Map(
        colors.map(color => [color.name, color])
      ).values()
    );
    
    console.log('Tailles disponibles :', this.availableSizes);
    console.log('Couleurs disponibles :', this.availableColors);

    // Tailles disponibles pour les vestes
    this.availableJacketSizes = [
      ...new Set(
        this.products
          .filter(product => product.type?.trim().toLowerCase() === 'suit')
          .flatMap(product => product.jacketSizes ?? [])
      )
    ].sort((a, b) => Number(a) - Number(b));

    // Tailles disponibles pour les pantalons
    this.availableTrouserSizes = [
      ...new Set(
        this.products
          .filter(product => product.type?.trim().toLowerCase() === 'suit')
          .flatMap(product => product.trouserSizes ?? [])
      )
    ].sort((a, b) => Number(a) - Number(b));

  }

  toggleRelevanceMenu(): void {
    this.isRelevanceMenuOpen = !this.isRelevanceMenuOpen;
    this.isSizeFilterOpen = false;
    this.isColorFilterOpen = false;
    this.isPriceFilterOpen = false;
    this.isGenderFilterOpen = false;
    this.isCategoryFilterOpen = false;
  }

  selectSort(sort: string): void {
    this.selectedSort = sort;
    this.isRelevanceMenuOpen = false;
    this.sortProducts();
  }

  sortProducts(): void {
    this.filteredProducts = [...this.filteredProducts].sort((a, b) => {

      switch (this.selectedSort) {

        case 'price-asc':
          return a.price - b.price;

        case 'price-desc':
          return b.price - a.price;

        case 'name-asc':
          return a.title.localeCompare(b.title, 'fr', {
            sensitivity: 'base'
          });

        case 'name-desc':
          return b.title.localeCompare(a.title, 'fr', {
            sensitivity: 'base'
          });

        default:
          return 0;
      }

    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (!target.closest('.filters-bar') &&
        !target.closest('.size-filter-container') &&
        !target.closest('.color-filter-container') &&
        !target.closest('.price-filter-container') &&
        !target.closest('.all-filters-modal')) {

      this.closeFilters();
    }
  }

  toggleAllFilters(): void {
    this.isAllFiltersOpen = !this.isAllFiltersOpen;

    this.isSizeFilterOpen = false;
    this.isColorFilterOpen = false;
    this.isPriceFilterOpen = false;
    this.isRelevanceMenuOpen = false;
    this.isGenderFilterOpen = false;
    this.isCategoryFilterOpen = false;
    
  }

  toggleModalSize(): void {
    this.isModalSizeOpen = !this.isModalSizeOpen;
  }

  toggleModalColor(): void {
    this.isModalColorOpen = !this.isModalColorOpen;
  }

  toggleModalPrice(): void {
    this.isModalPriceOpen = !this.isModalPriceOpen;
  }

  toggleModalGender(): void {
    this.isModalGenderOpen = !this.isModalGenderOpen;
  }

  toggleModalCategory(): void {
    this.isModalCategoryOpen = !this.isModalCategoryOpen;
  }

  toggleGenderFilter(): void {
    this.isGenderFilterOpen = !this.isGenderFilterOpen;

    this.isSizeFilterOpen = false;
    this.isColorFilterOpen = false;
    this.isPriceFilterOpen = false;
    this.isRelevanceMenuOpen = false;
    this.isCategoryFilterOpen = false;
  }

  selectGender(gender: string): void {
    if (this.selectedGender === gender) {
      this.selectedGender = '';
    } else {
      this.selectedGender = gender;
    }
  }

  // Ouvrir / fermer le filtre Catégorie
  toggleCategoryFilter(): void {
    this.isCategoryFilterOpen = !this.isCategoryFilterOpen;

    this.isGenderFilterOpen = false;
    this.isSizeFilterOpen = false;
    this.isColorFilterOpen = false;
    this.isPriceFilterOpen = false;
    this.isRelevanceMenuOpen = false;
  }

  // Sélectionner / désélectionner une catégorie
  selectCategory(category: string): void {
    if (this.selectedCategories.includes(category)) {
      this.selectedCategories = this.selectedCategories.filter(
        item => item !== category
      );
    } else {
      this.selectedCategories = [
        ...this.selectedCategories,
        category
      ];
    }
  }


  updatePageTitle(
    genderParam: string | null,
    categoryParam: string | null,
    typesParam: string | null
  ): void {

    const genders = genderParam
      ? genderParam.split(',').map(g => g.trim().toLowerCase())
      : [];

    let genderLabel = '';

    if (genders.includes('male') && !genders.includes('female')) {
      genderLabel = ' homme';
    } else if (genders.includes('female') && !genders.includes('male')) {
      genderLabel = ' femme';
    }

    const categoryLabels: { [key: string]: string } = {
      't-shirts': 'T-shirts',
      'tops': 'Tops',
      'pulls': 'Pulls et sweats',
      'jeans': 'Jeans',
      'pantalons': 'Pantalons',
      'costumes': 'Costumes',
      'robes': 'Robes',
      'vestes': 'Vestes',
      'chaussures': 'Chaussures',
      'shorts': 'Shorts',
      'sacs': 'Sacs',
      'accessoires': 'Accessoires'
    };

    let categorySlug = categoryParam;

    // Si la catégorie est transmise par le paramètre types
    if (!categorySlug && typesParam) {
      const includedTypes = typesParam
        .split(',')
        .map(type => type.trim().toLowerCase());

      const matchingCategory = this.categories.find(category =>
        category.types.length === includedTypes.length &&
        category.types.every(type => includedTypes.includes(type))
      );

      categorySlug = matchingCategory?.slug ?? null;
    }

    const categoryLabel = categorySlug
      ? categoryLabels[categorySlug.toLowerCase()] ?? null
      : null;

    this.breadcrumbGender = genderLabel;
    this.breadcrumbCategory = categoryLabel ?? '';
    this.breadcrumbGenderParam = genderParam ?? '';

    if (categoryLabel) {
      this.pageTitle = ` ${categoryLabel}${genderLabel}`;
    } else if (genderLabel) {
      this.pageTitle = `Tous nos produits${genderLabel}`;
    } else {
      this.pageTitle = 'Tous nos produits';
    }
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

