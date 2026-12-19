
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-size-guide-men-tops',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './size-guide-men-tops.component.html',
  styleUrl: './size-guide-men-tops.component.css'
})
export class SizeGuideMenTopsComponent {

  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }

}
