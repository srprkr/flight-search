import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import  { delay } from 'rxjs/operators';

export interface Flight {
  id: string;
  origin: string;
  destination: string;
  price: number;
  airline: string;
}

@Injectable({
  providedIn: 'root',
})
export class FlightService {
  private mockFlights: Flight[] = [
    { id: '1', origin: 'JFK', destination: 'LAX', price: 320, airline: 'Delta' },
    { id: '2', origin: 'JFK', destination: 'LAX', price: 275, airline: 'JetBlue' },
    { id: '3', origin: 'SFO', destination: 'ORD', price: 210, airline: 'United' },
  ];

  searchFlights(origin: string, destination: string): Observable<Flight[]> {
    const results = this.mockFlights.filter(
      f => f.origin === origin && f.destination === destination
    );
    // simulate network latency
    return of(results).pipe(delay(300));
  }
}
