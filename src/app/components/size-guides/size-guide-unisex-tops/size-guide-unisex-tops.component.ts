
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-size-guide-unisex-tops',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './size-guide-unisex-tops.component.html',
  styleUrl: './size-guide-unisex-tops.component.css'
})
export class SizeGuideUnisexTopsComponent {

  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }

}
