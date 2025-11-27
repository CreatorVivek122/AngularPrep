import { computed, inject } from '@angular/core';
import { Product } from './models/product';
import { patchState, signalMethod, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { produce } from 'immer'
import { ToasterService } from './services/toaster.service';
import { CartItems } from './models/cart';
export type EcommState = {
  products: Product[];
  category: string;
  wishlistItems:Product[];
  cartItems : CartItems[];
};

export const EcommStore = signalStore(
    {
        providedIn : "root"
    },
  withState({
    products: [
      {
        id: 'p001',
        name: 'Wireless Noise-Cancelling Headphones',
        description:
          'Premium wireless headphones with active noise cancellation and rich bass.',
        price: 149.99,
        imageUrl:
          'https://images.unsplash.com/photo-1519677100203-a0e668c92439',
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
        imageUrl:
          'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f',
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
        imageUrl:
          'https://images.unsplash.com/photo-1585386959984-a41552231693',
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
        imageUrl:
          'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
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
        imageUrl:
          'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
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
        imageUrl:
          'https://images.unsplash.com/photo-1589820296156-2454bb8a5033',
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
        imageUrl:
          'https://images.unsplash.com/photo-1519183071298-a2962be96c85',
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
        imageUrl:
          'https://images.unsplash.com/photo-1528701800489-20be9c5f85f7',
        rating: 4.3,
        reviewCount: 178,
        inStock: true,
        category: 'Sports',
      },
      {
        id: 'p009',
        name: 'Modern Table Lamp',
        description:
          'Minimalist LED table lamp with warm adjustable brightness.',
        price: 39.99,
        imageUrl:
          'https://images.unsplash.com/photo-1493666438817-866a91353ca9',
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
        imageUrl:
          'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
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
        imageUrl:
          'https://images.unsplash.com/photo-1600172454132-6121fae2da45',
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
        imageUrl:
          'https://images.unsplash.com/photo-1599058917212-d750089bc07c',
        rating: 4.6,
        reviewCount: 203,
        inStock: false,
        category: 'Fitness',
      },
    ],
    category : "all",
    wishlistItems : [],
    cartItems : [],
  }as EcommState),
  withComputed(({products, category, wishlistItems, cartItems})=>({
    filteredProducts : computed(()=>{
        if(category() === 'all') return products();
    return products().filter((p) => p.category.toLowerCase() === category().toLowerCase())

    }),
    wishlistCount : computed(()=>wishlistItems().length),
    cartCount : computed(()=> cartItems().reduce((ac, item)=> ac + item.quantity, 0)),
  })),
  withMethods((store, toaster = inject(ToasterService))=>({
    setCategory: signalMethod<string>((category : string) =>{
        patchState(store, {category})
    }),
    addToWishlist : (product: Product )=>{
        const updtedWishlistItems = produce(store.wishlistItems(), (draft)=>{
            if(!draft.find(p => p.id === product.id)){
                draft.push(product)
            }
        });
        patchState(store , {wishlistItems : updtedWishlistItems});
        toaster.success("Product added to wishlist.")
    },

    removeFromWishlist(product : Product){
        patchState(store, {wishlistItems : store.wishlistItems().filter(p => p.id !== product.id)});
        toaster.error("Product Removed from Wishlist")
    },

    clearWishlist:()=>{
      patchState (store, { wishlistItems : [] })
    },

    addToCart:(product : Product, quantity =1)=>{
      const exixtingItemsIndex = store.cartItems().findIndex(i => i.product.id === product.id);

      const updatedCartItems = produce(store.cartItems(), (draft)=>{
        if(exixtingItemsIndex !== -1){
          draft[exixtingItemsIndex].quantity += quantity;
          return;
        }

        draft.push({
          product,quantity
        })
      });

      patchState(store, {cartItems : updatedCartItems})

      toaster.success(exixtingItemsIndex == -1 ? "Product added To cart." : "Product added again.")
    },

    setItemQuantity(params: { productId : string, quantity : number }) {
      const index = store.cartItems().findIndex(c => c.product.id === params.productId );
      const updated = produce(store.cartItems(), (draft)=>{
        draft[index].quantity = params.quantity
      });

      patchState(store, { cartItems : updated});
    },
    
    addAllWishlistToCart: ()=>{
      const updatedCartItems = produce(store.cartItems(), (draft)=>{
        store.wishlistItems().forEach(p=>{
          if(!draft.find(c=> c.product.id === p.id)){
            draft.push({ product: p, quantity : 1 })
          }
        })
      });
      patchState(store, { cartItems: updatedCartItems, wishlistItems:[] })
      
  },  

  moveToWishlist : (product:Product) => {
    const updatedCartItems = store.cartItems().filter((p) =>p.product.id !== product.id);
    const updtedWishlistItems = produce(store.wishlistItems(), (draft)=>{
      if(!draft.find((p)=>p.id === product.description)){
        draft.push(product)
      }
    });

    patchState(store, { cartItems : updatedCartItems, wishlistItems: updtedWishlistItems })
  },

  removeFromCart:(product : Product)=>{
    patchState(store,{cartItems : store.cartItems().filter((c)=> c.product.id !== product.id)})
  }
  }))
);
