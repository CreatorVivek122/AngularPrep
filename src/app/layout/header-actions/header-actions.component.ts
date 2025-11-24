import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header-actions',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, RouterLink],
  template: `
    <div class="flex items-center gap-2">
      <button mat-icon-button aria-label="favorite" routerLink="/wishlist">
        <mat-icon>favorite</mat-icon>
      </button>

      <button mat-icon-button aria-label="cart">
        <mat-icon>shopping_cart</mat-icon>
      </button>

      <button mat-button>
        Sign-In
      </button>

      <!-- mat-flat-button approximates a filled/flat look in v19 -->
      <button mat-flat-button color="primary">
        Sign-Up
      </button>
    </div>
  `,
  styles: []
})
export class HeaderActionsComponent {}
