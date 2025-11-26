import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from "@angular/material/icon";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-empty-wishlist',
  imports: [MatIcon, RouterLink, MatButton],
  template: `
    <div class="flex flex-col items-center justify-center py-20 px-4 text-center bg-white">
      
      
      <div class="w-24 h-24 mb-10 rounded-2xl bg-blue-50 shadow-sm flex items-center justify-center border border-blue-100">
        <mat-icon class="text-blue-400 transform scale-[2]">favorite_border</mat-icon>
      </div>

      
      <h2 class="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">
        Your Wishlist Is Empty
      </h2>

      
      <p class="text-gray-500 mb-10 text-lg">
        Save Items for later
      </p>

      
      <button
        mat-flat-button
        color="primary"
        routerLink="/products/all"
        class="min-w-[220px] py-3 px-6 text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
      >
        Start Shopping
      </button>

    </div>
  `,
  styles: ``
})
export class EmptyWishlistComponent {}
