import { Injectable } from '@angular/core';
import { LocationItem, WeatherDetails } from './weather.models';

export const LOCATIONS_STUB: LocationItem[] = [
  { id: 1, name: 'Szczecin', region: 'Zachodniopomorskie' },
  { id: 2, name: 'Świnoujście', region: 'Zachodniopomorskie' },
  { id: 3, name: 'Kołobrzeg', region: 'Zachodniopomorskie' },
  { id: 4, name: 'Gdańsk', region: 'Pomorskie' },
];

export const WEATHER_DETAILS_STUB: Record<number, WeatherDetails> = {
  1: {
    id: 1,
    locationName: 'Szczecin',
    temperatureC: 6,
    humidityPercent: 82,
    windKmh: 18,
    condition: 'Zachmurzenie umiarkowane',
  },
  2: {
    id: 2,
    locationName: 'Świnoujście',
    temperatureC: 7,
    humidityPercent: 85,
    windKmh: 24,
    condition: 'Przelotny deszcz',
  },
  3: {
    id: 3,
    locationName: 'Kołobrzeg',
    temperatureC: 5,
    humidityPercent: 79,
    windKmh: 21,
    condition: 'Słonecznie z przejaśnieniami',
  },
  4: {
    id: 4,
    locationName: 'Gdańsk',
    temperatureC: 4,
    humidityPercent: 88,
    windKmh: 15,
    condition: 'Mgła poranna',
  },
};

@Injectable({
  providedIn: 'root',
})
export class Weather {
  public getLocations(): LocationItem[] {
    return LOCATIONS_STUB;
  }

  public getWeatherById(id: number): WeatherDetails | undefined {
    return WEATHER_DETAILS_STUB[id];
  }
}