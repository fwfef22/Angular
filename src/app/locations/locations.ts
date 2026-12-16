import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { Weather } from '../weather';
import { LocationItem } from '../weather.models';

@Component({
  selector: 'app-locations',
  imports: [RouterLink, MatCardModule, MatListModule, MatButtonModule],
  templateUrl: './locations.html',
  styleUrl: './locations.css',
})
export class Locations implements OnInit {
  private readonly weatherService = inject(Weather);
  protected locations: LocationItem[] = [];

  ngOnInit(): void {
    this.locations = this.weatherService.getLocations();
  }
}