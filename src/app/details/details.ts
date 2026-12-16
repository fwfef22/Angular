import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { Weather } from '../weather';
import { WeatherDetails } from '../weather.models';

@Component({
  selector: 'app-details',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatChipsModule, MatDividerModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly weatherService = inject(Weather);
  private paramSub?: Subscription;

  protected locationId: number | null = null;
  protected details?: WeatherDetails;

  ngOnInit(): void {
    this.paramSub = this.route.paramMap.subscribe((params) => {
      const rawId = params.get('id');
      const parsedId = rawId !== null ? Number(rawId) : NaN;
      this.locationId = Number.isNaN(parsedId) ? null : parsedId;
      this.details =
        this.locationId !== null
          ? this.weatherService.getWeatherById(this.locationId)
          : undefined;
    });
  }

  ngOnDestroy(): void {
    this.paramSub?.unsubscribe();
  }
}