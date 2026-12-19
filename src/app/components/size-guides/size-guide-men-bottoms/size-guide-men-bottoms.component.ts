import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-size-guide-men-bottoms',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './size-guide-men-bottoms.component.html',
  styleUrl: './size-guide-men-bottoms.component.css'
})
export class SizeGuideMenBottomsComponent {

  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }

}