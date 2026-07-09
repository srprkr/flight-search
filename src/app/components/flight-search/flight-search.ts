import { Component, DestroyRef, EventEmitter, inject, Output, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FlightService, Flight } from '../../services/flight';
import {combineLatest } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, startWith } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-flight-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './flight-search.html',
  styleUrl: './flight-search.css',
})
export class FlightSearch implements OnInit{
  private destroyRef = inject(DestroyRef);
  origin = new FormControl('');
  destination = new FormControl('');

  @Output() flightsFound = new EventEmitter<Flight[]>();

  flights = signal<Flight[]> ([]);
  loading = signal(false);
  hasSearched = signal(false);

  constructor( private flightService: FlightService) {}

  ngOnInit(): void {
    combineLatest([
      this.origin.valueChanges.pipe(startWith(this.origin.value)),
      this.destination.valueChanges.pipe(startWith(this.destination.value)),
    ])
    .pipe(
      debounceTime(300),
      distinctUntilChanged((prev: [string | null, string | null], curr: [string | null, string | null]) =>
  prev[0] === curr[0] && prev[1] === curr[1]
),
      switchMap(([origin, destination]) => {
        this.loading.set(true);
        return this.flightService.searchFlights(origin ?? '', destination ?? '');
      }),
      takeUntilDestroyed(this.destroyRef),
    )
    .subscribe(results => {
      this.flights.set(results);
      this.loading.set(false);
      this.hasSearched.set(true);
      this.flightsFound.emit(results);
    })
  }
}
