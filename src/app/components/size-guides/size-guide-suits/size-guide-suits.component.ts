import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-size-guide-suits',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './size-guide-suits.component.html',
  styleUrl: './size-guide-suits.component.css'
})
export class SizeGuideSuitsComponent {
  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }
}