import { Component, inject } from '@angular/core';
import { ViewPanelDirective } from "../../../directives/view-panel.directive";
import { MatIcon } from '@angular/material/icon';
import { EcommStore } from '../../../ecommerce.store';
import { MatButton } from "@angular/material/button";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-tease-wishlist',
  imports: [ViewPanelDirective, MatIcon, MatButton, RouterLink],
  template: `
    <div appViewPanel class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <mat-icon class="!text-red-500">favorite_border</mat-icon>
        <div class="">
          <h2 class="text-xl font-bold">
            Wishlist {{ store.wishlistCount() }}
          </h2>
          <p class="text-gray-500 text-sm">
            You have {{ store.wishlistCount() }} items saved for later.
          </p>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <button mat-button routerLink="/wishlist">View All</button>
        <button mat-flat-button color="primary" class="flex items-center gap-2" (click)="store.addAllWishlistToCart()">
          <mat-icon>shopping_cart</mat-icon>
          Add All to Cart
        </button>
      </div>
    </div>
  `,
  styles: ``,
})
export class TeaseWishlistComponent {
  store = inject(EcommStore);
}
