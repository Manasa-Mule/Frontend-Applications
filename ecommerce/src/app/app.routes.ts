import { Routes } from '@angular/router';
import { Register } from './register/register';
import { Login } from './login/login';
import { About } from './pages/about/about';
import { Cart } from './pages/cart/cart';
import { Dashboard } from './pages/dashboard/dashboard';
import { Products } from './pages/products/products';
import { Contact } from './pages/contact/contact';


export const routes: Routes = [
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'about', component: About },
  { path: 'cart', component: Cart },
  { path: 'dashboard', component: Dashboard },
  { path: 'product/:id', component: Products },
  { path: 'contact', component: Contact }
];
