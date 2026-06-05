import { Routes } from '@angular/router';
import { Cart } from './Components/cart/cart';
import { NotFound } from './Components/not-found/not-found';

export const routes: Routes = [
{
    path: '',
    redirectTo: 'cart',
    pathMatch: 'full'
},
{
    path: 'cart',
    component: Cart
},
{
    path: 'not-found',
    component: NotFound
},
{
    path: '**',
    component: NotFound
}
];
