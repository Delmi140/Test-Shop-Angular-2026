
import {
  Component,
  OnDestroy,
  OnInit,
  AfterViewInit,
  Inject,
  ViewChild,
  ElementRef
} from '@angular/core';

import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

import { RouterLink } from '@angular/router';
import { PLATFORM_ID } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy, AfterViewInit {

  product15?: Product;
  product157?: Product;
  product80?: Product;
  product75?: Product;
  featuredProducts: Product[] = [];
  section4Products: Product[] = [];
  section6Products: Product[] = [];
  product170?: Product;
  product115?: Product;
  product26?: Product;

  currentSlide = 0;

  @ViewChild('heroVideo')
  heroVideo?: ElementRef<HTMLVideoElement>;

  private carouselInterval: ReturnType<typeof setTimeout> | undefined;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.startCarousel();

    this.productService.getProducts().subscribe({
      next: (products) => {
        this.product157 = products.find(p => p.id === '157');
        this.product80 = products.find(p => p.id === '80');
        this.product15 = products.find(p => p.id === '15');
        this.product75 = products.find(p => p.id === '75');
        this.product170 = products.find(p => p.id === '170');
        this.product115 = products.find(p => p.id === '115');
        this.product26 = products.find(p => p.id === '26');

        const featuredIds = ['58', '137', '167', '153', '71'];

        this.featuredProducts = featuredIds
          .map(id => products.find(p => p.id === id))
          .filter((product): product is Product => product !== undefined);

        const section4Ids = ['53', '78', '158', '188', '69'];

        this.section4Products = section4Ids
          .map(id => products.find(p => p.id === id))
          .filter((product): product is Product => product !== undefined);

        const section6Ids = ['111', '79', '12', '81', '63'];

        this.section6Products = section6Ids
          .map(id => products.find(p => p.id === id))
          .filter((product): product is Product => product !== undefined);

      },
      error: (error) => {
        console.error('Erreur de chargement des produits :', error);
      }
    });
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.launchVideo();
      }, 300);
    }
  }

  ngOnDestroy(): void {
    this.stopCarousel();
  }

  launchVideo(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const video = this.heroVideo?.nativeElement;

    if (!video) {
      console.warn('La vidéo du carrousel est introuvable.');
      return;
    }

    video.muted = true;
    video.defaultMuted = true;

    video.play().then(() => {
      console.log('La vidéo a démarré automatiquement.');
    }).catch(error => {
      console.error('Erreur de lecture vidéo :', error);
    });
  }

  playVideo(event: Event): void {
    const video = event.currentTarget as HTMLVideoElement;

    video.muted = true;

    video.play().catch(error => {
      console.warn('Lecture vidéo impossible :', error);
    });
  }

  startCarousel(): void {
    const displayTimes = [42000, 10000, 10000];

    const scheduleNextSlide = () => {
      const delay = displayTimes[this.currentSlide];

      this.carouselInterval = setTimeout(() => {
        this.nextSlide();
        scheduleNextSlide();
      }, delay);
    };

    scheduleNextSlide();
  }

  stopCarousel(): void {
    if (this.carouselInterval) {
      clearTimeout(this.carouselInterval);
    }
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % 3;
  }

  previousSlide(): void {
    this.currentSlide = (this.currentSlide - 1 + 3) % 3;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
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
