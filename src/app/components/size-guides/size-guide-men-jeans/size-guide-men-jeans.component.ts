import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-size-guide-men-jeans',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './size-guide-men-jeans.component.html',
  styleUrl: './size-guide-men-jeans.component.css'
})
export class SizeGuideMenJeansComponent {
  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }
}