import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Random } from './random/random';
import { List } from './list/list';
import { LocationItem, WeatherApiService, WeatherDataItem } from './weather-api.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, Random, List],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected title = 'Angular – Podstawy (Anhelina Vilchynska, 55686)';

  private readonly api = inject(WeatherApiService);

  locations: LocationItem[] = [];
  selectedLocationId: number | null = null;
  weatherList: WeatherDataItem[] = [];

  newLocation: LocationItem = { city: '', country: '' };
  newWeather: WeatherDataItem = {
    date: new Date().toISOString().slice(0, 10),
    temperature: 15,
    humidity: 60
  };

  statusMessage = '';
  errorMessage = '';

  ngOnInit(): void {
    this.loadLocations();
  }

  loadLocations(): void {
    this.errorMessage = '';
    this.api.getLocations().subscribe({
      next: (data) => {
        this.locations = data;
        if (this.selectedLocationId === null && data.length > 0 && data[0].id != null) {
          this.selectLocation(data[0].id);
        }
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
      }
    });
  }

  createLocation(): void {
    this.errorMessage = '';
    this.statusMessage = '';
    this.api.createLocation(this.newLocation).subscribe({
      next: (created) => {
        this.newLocation = { city: '', country: '' };
        this.statusMessage = `Dodano lokalizację: ${created.city} (${created.country})`;
        this.loadLocations();
        if (created.id != null) {
          this.selectLocation(created.id);
        }
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
      }
    });
  }

  selectLocation(id: number): void {
    this.selectedLocationId = id;
    this.errorMessage = '';
    this.api.getWeatherForLocation(id).subscribe({
      next: (items) => {
        this.weatherList = items;
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
      }
    });
  }

  addWeather(): void {
    if (this.selectedLocationId == null) {
      this.errorMessage = 'Najpierw wybierz lokalizację.';
      return;
    }
    this.errorMessage = '';
    this.statusMessage = '';
    this.api.addWeatherData(this.selectedLocationId, this.newWeather).subscribe({
      next: () => {
        this.statusMessage = 'Dodano dane meteorologiczne.';
        this.selectLocation(this.selectedLocationId!);
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
      }
    });
  }
}