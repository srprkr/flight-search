import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FlightService, Flight } from '../../services/flight';

@Component({
  selector: 'app-flight-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './flight-search.html',
  styleUrl: './flight-search.css',
})
export class FlightSearch {
  @Input() origin = '';
  @Input() destination = '';
  @Output() flightsFound = new EventEmitter<Flight[]>();

  flights = signal<Flight[]> ([]);
  loading = signal(false);
  hasSearched = signal(false);

  constructor( private flightService: FlightService) {}

  onSearch(): void {
    this.loading.set(true);
    this.flightService.searchFlights(this.origin, this.destination)
      .subscribe(results => {
        this.flights.set(results);
        this.loading.set(false);
        this.hasSearched.set(true);
        this.flightsFound.emit(results);
      });
  }

}
