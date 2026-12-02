import { Routes } from '@angular/router';
import { authGuard } from './core/auth-guard';
import { AddGear } from './pages/add-gear/add-gear';
import { Catalogue } from './pages/catalogue/catalogue';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';

export const routes: Routes = [
  { path: '', component: Catalogue, title: 'Gear catalogue | CommonRig' },
  { path: 'login', component: Login, title: 'Log in | CommonRig' },
  { path: 'register', component: Register, title: 'Create account | CommonRig' },
  { path: 'gear/new', component: AddGear, canActivate: [authGuard], title: 'Add gear | CommonRig' },
  { path: '**', redirectTo: '' },
];
