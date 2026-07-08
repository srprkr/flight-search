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

  constructor( private flightService: FlightService) {}

  onSearch(): void {
    this.loading.set(true);
    console.log('search started', this.origin, this.destination);
    this.flightService.searchFlights(this.origin, this.destination)
      .subscribe(results => {
        console.log('got results', results);
        this.flights.set(results);
        this.loading.set(false);
        this.flightsFound.emit(results);
      });
  }

}
