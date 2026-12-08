import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  imports: [FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  protected newItemText: string = '';
  protected items: string[] = ['Pierwszy element', 'Drugi element'];

  protected addItem(): void {
    const value = this.newItemText.trim();
    if (!value) {
      return;
    }
    this.items.push(value);
    this.newItemText = '';
  }

  protected removeItem(index: number): void {
    this.items.splice(index, 1);
  }
}