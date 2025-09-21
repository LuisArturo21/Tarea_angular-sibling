import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Airline {
  name: string;
  hub: string;
  fleetSize: number;
  alliance: string;
  slogan: string;
  country: string;
}

@Component({
  selector: 'app-airlines-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './airlines-list.html',
  styleUrls: ['./airlines-list.scss']
})
export class AirlinesListComponent {
  @Input() currentlySelected: Airline | null = null;
  @Output() airlineSelected = new EventEmitter<Airline>();

  airlines: Airline[] = [
   { name: 'Volaris', hub: 'Guadalajara', fleetSize: 129, alliance: 'Ninguna', slogan: 'Precios que te hacen viajar.', country: 'México' },
    { name: 'Aeroméxico', hub: 'Ciudad de México', fleetSize: 111, alliance: 'SkyTeam', slogan: 'La línea que nos une.', country: 'México' },
    { name: 'Viva Aerobus', hub: 'Monterrey', fleetSize: 83, alliance: 'Ninguna', slogan: 'Lo que necesitas para volar.', country: 'México' },
    { name: 'American Airlines', hub: 'Dallas/Fort Worth', fleetSize: 965, alliance: 'Oneworld', slogan: 'Going for great.', country: 'Estados Unidos' },
    { name: 'Delta', hub: 'Atlanta', fleetSize: 981, alliance: 'SkyTeam', slogan: 'Keep climbing.', country: 'Estados Unidos' },
    { name: 'Emirates', hub: 'Dubái', fleetSize: 262, alliance: 'Ninguna', slogan: 'Fly Better.', country: 'Emiratos Árabes Unidos' },
    { name: 'Qatar Airways', hub: 'Doha', fleetSize: 248, alliance: 'Oneworld', slogan: 'Going Places Together.', country: 'Catar' },
    { name: 'British Airways', hub: 'Londres-Heathrow', fleetSize: 257, alliance: 'Oneworld', slogan: 'To Fly. To Serve.', country: 'Reino Unido' },
    { name: 'Singapore Airlines', hub: 'Singapur', fleetSize: 157, alliance: 'Star Alliance', slogan: 'A Great Way to Fly.', country: 'Singapur' },
  ];

  selectAirline(airline: Airline): void {
    this.airlineSelected.emit(airline);
  }
}