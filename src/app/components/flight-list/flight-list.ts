import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Flight } from '../../services/flight';

@Component({
  selector: 'app-flight-list',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './flight-list.html',
  styleUrl: './flight-list.css',
})
export class FlightList {
  @Input() flights: Flight[] = [];
  @Input() loading = false;
  @Input() hasSearched = false;

  trackByFlightId(index: number, flight: Flight): string {
    return flight.id;
  }
}