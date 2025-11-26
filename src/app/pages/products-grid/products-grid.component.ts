import { Component, computed, inject, input, signal } from '@angular/core';
import { Product } from '../../models/product';
import { ProductCardsComponent } from "../../components/product-cards/product-cards.component";
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav'
import { MatNavList, MatListItem, MatListItemTitle } from "@angular/material/list"
import { RouterLink } from "@angular/router";
import { TitleCasePipe } from '@angular/common';
import { EcommStore } from '../../ecommerce.store';
import { ToggleWishlistButtonComponent } from "../../components/toggle-wishlist-button/toggle-wishlist-button.component";

@Component({
  selector: 'app-products-grid',
  imports: [ProductCardsComponent, MatSidenav, MatSidenavContainer, MatSidenavContent, MatNavList, MatListItem, MatListItemTitle, RouterLink, TitleCasePipe, ToggleWishlistButtonComponent],
  template: `
  <mat-sidenav-container>
    <mat-sidenav mode="side" opened="true">
      <div class="p-6 text-center">
        <h2 class="text-xl font-bold text-gray-900 mb-2">Categories</h2>
        <mat-nav-list >
          @for(cat of categories(); track cat){
            <mat-list-item class="my-2" [routerLink]='["/products", cat]' [activated]="cat === category()">
              <span matListItemTitle class="font-medium" [class]="cat === category() ? '!text-white' : null" >
                {{cat | titlecase}}
              </span>
            </mat-list-item>
          }
        </mat-nav-list>
      </div>
    </mat-sidenav>
    <mat-sidenav-content class="bg-gray-100 p-6 h-full">
      <h1 class="text-2xl font-bold text-gray-900 mb-1" >{{ category() | titlecase }}</h1>
      <p class="text-base text-gray-600 mb-6">{{store.filteredProducts().length}} products found.</p>
      <div class="responsive-grid">
        @for (product of store.filteredProducts(); track product.id) {
          <app-product-cards [product]="product">
            <app-toggle-wishlist-button class="!absolute z-10 top-3 right-3" [product]="product"/>
          </app-product-cards>
        }
      </div>

    </mat-sidenav-content>
  </mat-sidenav-container>
    <!-- <div class="bg-gray-100 p-6 h-full">
      
    </div> -->

  `,
  styles: ``,
})
export class ProductsGridComponent {
  category = input<string>('all');
  products = signal<Product[]>([
    {
      id: 'p001',
      name: 'Wireless Noise-Cancelling Headphones',
      description:
        'Premium wireless headphones with active noise cancellation and rich bass.',
      price: 149.99,
      imageUrl: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439',
      rating: 4.6,
      reviewCount: 284,
      inStock: true,
      category: 'Electronics',
    },
    {
      id: 'p002',
      name: 'Smart Fitness Watch',
      description:
        'Lightweight smartwatch with sleep tracking, heart-rate monitoring, and GPS.',
      price: 89.99,
      imageUrl: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f',
      rating: 4.4,
      reviewCount: 190,
      inStock: true,
      category: 'Wearables',
    },
    {
      id: 'p003',
      name: 'Portable Bluetooth Speaker',
      description:
        'Compact, waterproof speaker with powerful bass and 12-hour playback.',
      price: 59.99,
      imageUrl: 'https://images.unsplash.com/photo-1585386959984-a41552231693',
      rating: 4.2,
      reviewCount: 132,
      inStock: false,
      category: 'Audio',
    },
    {
      id: 'p004',
      name: '4K Ultra HD Monitor',
      description:
        '27-inch 4K IPS display with vibrant colors and slim bezels.',
      price: 299.99,
      imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
      rating: 4.8,
      reviewCount: 97,
      inStock: true,
      category: 'Computers',
    },
    {
      id: 'p005',
      name: 'Mechanical Gaming Keyboard',
      description:
        'RGB backlit mechanical keyboard with tactile switches for fast response.',
      price: 79.99,
      imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
      rating: 4.5,
      reviewCount: 215,
      inStock: true,
      category: 'Gaming',
    },
    {
      id: 'p006',
      name: 'Ergonomic Office Chair',
      description:
        'Comfortable office chair with lumbar support and breathable mesh.',
      price: 129.99,
      imageUrl: 'https://images.unsplash.com/photo-1589820296156-2454bb8a5033',
      rating: 4.7,
      reviewCount: 342,
      inStock: true,
      category: 'Furniture',
    },
    {
      id: 'p007',
      name: 'DSLR Professional Camera',
      description:
        'High-resolution DSLR camera with interchangeable lenses and 4K video.',
      price: 899.99,
      imageUrl: 'https://images.unsplash.com/photo-1519183071298-a2962be96c85',
      rating: 4.9,
      reviewCount: 160,
      inStock: true,
      category: 'Photography',
    },
    {
      id: 'p008',
      name: 'Running Shoes',
      description:
        'Lightweight shoes with cushioned soles designed for long-distance running.',
      price: 69.99,
      imageUrl: 'https://images.unsplash.com/photo-1528701800489-20be9c5f85f7',
      rating: 4.3,
      reviewCount: 178,
      inStock: true,
      category: 'Sports',
    },
    {
      id: 'p009',
      name: 'Modern Table Lamp',
      description: 'Minimalist LED table lamp with warm adjustable brightness.',
      price: 39.99,
      imageUrl: 'https://images.unsplash.com/photo-1493666438817-866a91353ca9',
      rating: 4.1,
      reviewCount: 85,
      inStock: true,
      category: 'Home',
    },
    {
      id: 'p010',
      name: 'Premium Coffee Beans',
      description:
        'Freshly roasted Arabica beans sourced from Colombian farms.',
      price: 14.99,
      imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
      rating: 4.8,
      reviewCount: 412,
      inStock: true,
      category: 'Grocery',
    },
    {
      id: 'p011',
      name: 'Stainless Steel Water Bottle',
      description:
        'Insulated bottle that keeps drinks cold for 24 hours and hot for 12.',
      price: 24.99,
      imageUrl: 'https://images.unsplash.com/photo-1600172454132-6121fae2da45',
      rating: 4.5,
      reviewCount: 156,
      inStock: true,
      category: 'Outdoors',
    },
    {
      id: 'p012',
      name: 'Yoga Mat',
      description: 'Non-slip yoga mat with 8mm cushioning for extra comfort.',
      price: 29.99,
      imageUrl: 'https://images.unsplash.com/photo-1599058917212-d750089bc07c',
      rating: 4.6,
      reviewCount: 203,
      inStock: false,
      category: 'Fitness',
    },
  ]);

  // filteredProducts = computed(() =>{

  //   if(this.category() === 'all') return this.products();
  //   return this.products().filter((p) => p.category.toLowerCase() === this.category().toLowerCase())
  // }
  // );

  store = inject(EcommStore)

  categories = signal<string[]>(["all", "electronics", "fitness", "grocery", "home"])

  constructor(){
    this.store.setCategory(this.category)
  }
}
