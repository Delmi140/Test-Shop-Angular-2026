import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-size-guide-unisex-bottoms',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './size-guide-unisex-bottoms.component.html',
  styleUrl: './size-guide-unisex-bottoms.component.css'
})
export class SizeGuideUnisexBottomsComponent {
  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }
}