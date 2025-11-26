import { Component, inject, input, output, computed } from '@angular/core';
import { Product } from '../../models/product';
import { MatIcon } from "@angular/material/icon";
import { MatButtonModule, MatIconButton } from '@angular/material/button';
import { EcommStore } from '../../ecommerce.store';


@Component({
  selector: 'app-product-cards',
  imports: [MatIcon,MatButtonModule],
  template: `
    <div
      class="relative bg-white cursor-pointer round-xl shadow-lg overflow-hidden flex flex-col h-full"
    >
      <img
        [src]="product().imageUrl"
        class="w-full h-[300px] object-cover rounded-t-xl"
      />
      <ng-content/>

      <div class="p-5 flex flex-col flex-1">
        <h3 class="text-lg font-semibold text-gray-900 mb-2 leading-tight ">
          {{ product().name }}
        </h3>
        <p class="text-sm text-gray-600 mb-4 flex-1 leading-relaxed">
          {{ product().description }}
        </p>

        <!-- add rating component here -->

        <div class="text-sm font-medium mb-4">
          {{ product().inStock ? 'In Stock' : 'Out Of Stock' }}
        </div>

        <div class="flex items-center justify-between mt-auto">
          <span class="text-2xl font-bold text-gray-900">
            ₹{{ product().price }}
          </span>
          <button mat-flat-button color="primary" (click)="addToCartClicked.emit(product())">
            <mat-icon>shopping_cart</mat-icon>
            Add_to_Cart
          </button>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductCardsComponent {
  product = input.required<Product>();

  addToCartClicked = output<Product>();

  
}
