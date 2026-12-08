import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Random {
  public getRandom(max: number): number {
    const upperBound = Math.max(1, Math.floor(max));
    return Math.floor(Math.random() * upperBound) + 1;
  }
}