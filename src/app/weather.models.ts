export interface LocationItem {
  id: number;
  name: string;
  region: string;
}

export interface WeatherDetails {
  id: number;
  locationName: string;
  temperatureC: number;
  humidityPercent: number;
  windKmh: number;
  condition: string;
}