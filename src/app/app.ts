import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AirlinesListComponent, Airline } from './components/airlines-list/airlines-list'; 
import { AirlineDetailsComponent } from './components/airline-details/airline-details';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ CommonModule, AirlinesListComponent, AirlineDetailsComponent ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  selectedAirline: Airline | null = null;

  onAirlineSelected(airline: Airline): void {
    this.selectedAirline = airline;
  }

  onSelectionCleared(): void {
    this.selectedAirline = null;
  }
}