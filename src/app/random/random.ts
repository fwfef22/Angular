import { Component, Input, OnInit, inject } from '@angular/core';
import { Random as RandomService } from '../random';

@Component({
  selector: 'app-random',
  imports: [],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random implements OnInit {
  @Input() max: number = 10;

  private readonly randomService = inject(RandomService);
  protected value: number = 1;

  ngOnInit(): void {
    this.generate();
  }

  protected generate(): void {
    this.value = this.randomService.getRandom(this.max);
  }

  protected get isLessOrEqualHalf(): boolean {
    return this.value <= 0.5 * this.max;
  }
}