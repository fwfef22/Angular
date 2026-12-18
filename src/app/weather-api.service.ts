import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface LocationItem {
  id?: number;
  city: string;
  country: string;
}

export interface WeatherDataItem {
  id?: number;
  date: string;
  temperature: number;
  humidity?: number | null;
}

@Injectable({ providedIn: 'root' })
export class WeatherApiService {
  private readonly http = inject(HttpClient);
 private readonly baseUrl = 'http://localhost:55686/api';
  getLocations(): Observable<LocationItem[]> {
    return this.http
      .get<LocationItem[]>(`${this.baseUrl}/locations`)
      .pipe(catchError((err) => this.handleError(err)));
  }

  createLocation(payload: LocationItem): Observable<LocationItem> {
    return this.http
      .post<LocationItem>(`${this.baseUrl}/locations`, payload)
      .pipe(catchError((err) => this.handleError(err)));
  }

  getWeatherForLocation(locationId: number): Observable<WeatherDataItem[]> {
    return this.http
      .get<WeatherDataItem[]>(`${this.baseUrl}/locations/${locationId}/weather`)
      .pipe(catchError((err) => this.handleError(err)));
  }

  addWeatherData(locationId: number, payload: WeatherDataItem): Observable<WeatherDataItem> {
    return this.http
      .post<WeatherDataItem>(`${this.baseUrl}/locations/${locationId}/weather`, payload)
      .pipe(catchError((err) => this.handleError(err)));
  }

  private handleError(error: HttpErrorResponse) {
    const serverMessage =
      typeof error.error === 'object' && error.error?.message
        ? error.error.message
        : `Błąd HTTP ${error.status || 'sieci'}`;
    return throwError(() => new Error(serverMessage));
  }
}