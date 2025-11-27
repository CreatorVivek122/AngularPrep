import { Component, inject } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatBadge } from '@angular/material/badge'
import { EcommStore } from '../../ecommerce.store';

@Component({
  selector: 'app-header-actions',
  standalone: true,
  imports: [MatButton, MatIcon, RouterLink, MatBadge, MatIconButton],
  template: `
    <div class="flex items-center gap-2">
      <button mat-icon-button aria-label="favorite" routerLink="/wishlist" [matBadge]="store.wishlistCount()" [matBadgeHidden]="store.wishlistCount() == 0">
        <mat-icon>favorite</mat-icon>
      </button>

      

      <button mat-icon-button [matBadge]="store.cartCount()" [matBadgeHidden]="store.cartCount() === 0" routerLink="/cart">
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
export class HeaderActionsComponent {
  store = inject(EcommStore)
}
