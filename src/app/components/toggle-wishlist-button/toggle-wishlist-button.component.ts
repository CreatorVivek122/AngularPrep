import { Component, computed, inject, input } from '@angular/core';
import { MatIcon } from "@angular/material/icon";
import { EcommStore } from '../../ecommerce.store';
import { Product } from '../../models/product';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-toggle-wishlist-button',
  imports: [MatIconButton,MatIcon],
  template: `
    <button 
        class=" w-10 h-10 rounded-full !bg-white border-0 shadow-md flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 hover"
        [class]= "inWishlist() ? '!text-red-500' : '!text-grey-400'" 
        mat-icon-button
        (click)="toogleWishlist(product())">
        <mat-icon>{{inWishlist() ? 'favorite' : 'favorite_border'}}</mat-icon>
      </button>
  `,
  styles: ``
})
export class ToggleWishlistButtonComponent {

  product = input.required<Product>()
  inWishlist = computed(()=> this.store.wishlistItems().find(p => p.id === this.product().id))

  store = inject(EcommStore)
  toogleWishlist(product : Product){
    if(this.inWishlist()){
      this.store.removeFromWishlist(product);
    }else{
      this.store.addToWishlist(product);
    }
  }

}
