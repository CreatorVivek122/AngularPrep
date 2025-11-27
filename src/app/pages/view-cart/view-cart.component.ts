import { Component } from '@angular/core';
import { BackButtonComponent } from "../../components/back-button/back-button.component";
import { ListCartItemsComponent } from "./list-cart-items/list-cart-items.component";
import { TeaseWishlistComponent } from "./tease-wishlist/tease-wishlist.component";
import { SummarizeOrderComponent } from "../../components/summarize-order/summarize-order.component";

@Component({
  selector: 'app-view-cart',
  imports: [BackButtonComponent, ListCartItemsComponent, TeaseWishlistComponent, SummarizeOrderComponent],
  template: `
    <div class="mx-auto max-w-[1200px] py-6">
      <app-back-button class="mb-6" navigateTo="/products/all">Continue Shopping</app-back-button>
      <h1 class="text-3xl font-extrabold mb-4">Shopping Cart</h1>

      <app-tease-wishlist class="mb-6 block"/>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <app-list-cart-items/>
        </div>
        <div class="">
          <app-summarize-order />
        </div>
      </div>
    </div>
  `,
  styles: ``
})
export  class ViewCartComponent {

}
