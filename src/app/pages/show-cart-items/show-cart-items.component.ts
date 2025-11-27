import { Component, computed, inject, input } from '@angular/core';
import { CartItems } from '../../models/cart';
import { QtySelectorComponent } from "../../components/qty-selector/qty-selector.component";
import { EcommStore } from '../../ecommerce.store';
import { MatButtonModule } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-show-cart-items',
  imports: [QtySelectorComponent, MatButtonModule, MatIcon],
  template: `
    <div class="grid grid-cols-3 grid-cols-[3fr_1fr_1fr]">
      <div class="flex items-center gap-4">
        <img
          [src]="item().product.imageUrl"
          class="w-24 h-24 rounded-lg object-cover"
        />
        <div>
          <div class="tex-lg text-gray-900 font-semibold">
            {{ item().product.name }}
          </div>
          <div class="tex-lg text-gray-600">₹{{ item().product.price }}</div>
        </div>
      </div>

      <app-qty-selector [quantity]="item().quantity" (qtyUpdate)="store.setItemQuantity({ productId : item().product.id, quantity: $event})"/>

      <div class="flex flex-col items-end ">
        <div class="text-right text-lg font-semibold">
          ₹{{ total() }}
        </div>
        <div class="flex -me-3">
          <button mat-icon-button (click)="store.moveToWishlist(item().product)">
            <mat-icon>favorite_border</mat-icon>
          </button>
          <button mat-icon-button (click)="store.removeFromCart(item().product)">
            <mat-icon>delete</mat-icon>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class ShowCartItemsComponent {
  item = input.required<CartItems>();
  store = inject(EcommStore);
  total = computed(() =>
    (this.item().product.price * this.item().quantity).toFixed(2)
  );
}
