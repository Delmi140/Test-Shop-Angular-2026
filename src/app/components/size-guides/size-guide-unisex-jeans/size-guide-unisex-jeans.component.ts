import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-size-guide-unisex-jeans',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './size-guide-unisex-jeans.component.html',
  styleUrl: './size-guide-unisex-jeans.component.css'
})
export class SizeGuideUnisexJeansComponent {
  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }
}