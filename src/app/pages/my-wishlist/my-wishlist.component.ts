import { Component, computed, inject, input } from '@angular/core';
import { BackButtonComponent } from '../../components/back-button/back-button.component';
import { EcommStore } from '../../ecommerce.store';
import { ProductCardsComponent } from '../../components/product-cards/product-cards.component';
import { Product } from '../../models/product';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton, MatButton } from '@angular/material/button';
import { EmptyWishlistComponent } from "./empty-wishlist/empty-wishlist.component";

@Component({
  selector: 'app-my-wishlist',
  imports: [BackButtonComponent, ProductCardsComponent, MatIconButton, MatIcon, MatButton, EmptyWishlistComponent],
  template: `
    <div class="mx-auto max-w-[1200px] py-6 px-4">
      <app-back-button class="mb-6" navigateTo="/products/all">
        Continue Shopping
      </app-back-button>

      @if (store.wishlistCount() > 0) {
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold">My Wishlist</h1>
        <span class="text-gray-500 text-xl"
          >{{ store.wishlistCount() }} items</span
        >
      </div>
      <div class="responsive-grid">
        @for (product of store.wishlistItems(); track product.id) {
        <app-product-cards [product]="product">
          <button
            class="!absolute z-10 top-3 right-3 w-10 h-10 rounded-full !bg-white border-0 shadow-md flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 hover"
            mat-icon-button
            (click)="store.removeFromWishlist(product)"
          >
            <mat-icon>delete</mat-icon>
          </button>
        </app-product-cards>
        }
      </div>
      <div class="mt-8 flex justify-center">
        <button  class="border border-red-600 text-red-600 hover:bg-red-50 active:bg-red-100 font-medium px-4 py-2 rounded-lg" (click)="store.clearWishlist()">
          Clear Wishlist
        </button>
      </div>
      } @else {
        <app-empty-wishlist/>
      }
    </div>
  `,
  styles: ``,
})
export class MyWishlistComponent {
  store = inject(EcommStore);

  product = input.required<Product>();
  inWishlist = computed(() =>
    this.store.wishlistItems().find((p) => p.id === this.product().id)
  );

  // store = inject(EcommStore)
  toogleWishlist(product: Product) {
    if (this.inWishlist()) {
      this.store.removeFromWishlist(product);
    } else {
      this.store.addToWishlist(product);
    }
  }
}
