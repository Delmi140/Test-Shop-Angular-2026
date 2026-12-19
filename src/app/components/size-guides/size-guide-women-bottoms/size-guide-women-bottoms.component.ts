import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-size-guide-women-bottoms',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './size-guide-women-bottoms.component.html',
  styleUrl: './size-guide-women-bottoms.component.css'
})
export class SizeGuideWomenBottomsComponent {

  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }

}