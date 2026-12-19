import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-size-guide-women-jeans',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './size-guide-women-jeans.component.html',
  styleUrl: './size-guide-women-jeans.component.css'
})
export class SizeGuideWomenJeansComponent {
  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }
}