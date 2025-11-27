import { Component, inject } from '@angular/core';
import { ViewPanelDirective } from "../../../directives/view-panel.directive";
import { EcommStore } from '../../../ecommerce.store';
import { ShowCartItemsComponent } from "../../show-cart-items/show-cart-items.component";

@Component({
  selector: 'app-list-cart-items',
  imports: [ViewPanelDirective, ShowCartItemsComponent],
  template: `
    <div appViewPanel>
      <h2 class="text-2xl font-bold mb-4">Cart Items  ({{store.cartCount()}})</h2>
      <div class="flex flex-col gap-6">
        @for (item of store.cartItems(); track item.product.id) {
          <app-show-cart-items [item]="item" />
        }
      </div>
    </div>
  `,
  styles: ``
})
export class ListCartItemsComponent {

  store = inject(EcommStore)

}
