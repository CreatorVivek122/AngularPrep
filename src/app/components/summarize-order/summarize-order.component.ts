import { Component, computed, inject } from '@angular/core';
import { ViewPanelDirective } from "../../directives/view-panel.directive";
import { EcommStore } from '../../ecommerce.store';

@Component({
  selector: 'app-summarize-order',
  imports: [ViewPanelDirective],
  template: `
    <div appViewPanel class="">
      <h2 class="text-2xl mb-4 font-bold">Order Summary</h2>
      <div class="space-y-3 text-lg pt-4">
        <div class="flex justify-between border-t">
          <span>Subtotal</span>
          <span>₹ {{subTotal()}}</span>
        </div>
        <div class="flex justify-between">
          <span>Tax</span>
          <span>₹ {{tax()}}</span>
        </div>
        <div class="flex justify-between border-t pt-3 font-bold text-lg ">
          <span>Total</span>
          <span>₹ {{total()}}</span>
        </div>
      </div>
    </div>
  `,
  styles: ``
})
export class SummarizeOrderComponent {
  store = inject(EcommStore)

  subTotal = computed(()=> Math.round(this.store.cartItems().reduce((acc, item)=> acc + (item.product.price * item.quantity),0)));

  tax = computed(()=>Math.round(0.18 * this.subTotal()));

  total = computed(()=>this.subTotal() - this.tax())
}
