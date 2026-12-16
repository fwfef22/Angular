import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, MatButtonModule, MatToolbarModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'Aplikacja meteorologiczna – Anhelina Vilchynska (55686)';
  protected variant = signal<1 | 2>(1);

  protected setVariant(v: 1 | 2): void {
    this.variant.set(v);
  }
}