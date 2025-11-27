import { Routes } from '@angular/router';

export const routes: Routes = [
    {path:"", pathMatch:"full", redirectTo:'products/all'},
    {path:'products/:category', loadComponent:()=>import('./pages/products-grid/products-grid.component').then(c=>c.ProductsGridComponent)},
    {path:'wishlist', loadComponent:()=>import('./pages/my-wishlist/my-wishlist.component').then(c=>c.MyWishlistComponent)},
    {path:'cart', loadComponent:()=>import('./pages/view-cart/view-cart.component').then(c=>c.ViewCartComponent)},
];
