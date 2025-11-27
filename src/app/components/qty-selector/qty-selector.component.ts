import { Component, input, output, Output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-qty-selector',
  imports: [MatIconButton, MatIcon],
  template: `
    <div class="flex items-center gap-3">
      <div class="inline-flex items-center">
        <button mat-icon-button [disabled]="quantity() === 1" (click)="qtyUpdate.emit(quantity() - 1)">
          <mat-icon>remove</mat-icon>
        </button>
        <div class="px-3"> {{ quantity() }} </div>
        <button mat-icon-button (click)="qtyUpdate.emit(quantity() + 1)">
          <mat-icon>add</mat-icon>
        </button>
      </div>
    </div>
  `,
  styles: ``
})
export class QtySelectorComponent {
  quantity = input(0);
  qtyUpdate = output<number>()
}
