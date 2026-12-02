import { Routes } from '@angular/router';
import { Catalogue } from './pages/catalogue/catalogue';
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: '', component: Catalogue, title: 'Gear catalogue | CommonRig' },
  { path: 'login', component: Login, title: 'Log in | CommonRig' },
  { path: '**', redirectTo: '' },
];
