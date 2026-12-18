
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-size-guide-women-tops',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './size-guide-women-tops.component.html',
  styleUrl: './size-guide-women-tops.component.css'
})
export class SizeGuideWomenTopsComponent {

  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }

}
