import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Airline } from '../airlines-list/airlines-list'; 

@Component({
  selector: 'app-airline-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './airline-details.html',
  styleUrls: ['./airline-details.scss']
})
export class AirlineDetailsComponent {
  @Input() airline: Airline | null = null;
  @Output() selectionCleared = new EventEmitter<void>();

  clearSelection(): void {
    this.selectionCleared.emit();
  }
}