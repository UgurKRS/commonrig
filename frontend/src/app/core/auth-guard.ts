import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

// Sin sesión, la ruta lleva al login
export const authGuard: CanActivateFn = () => {
  return inject(Auth).isLoggedIn() ? true : inject(Router).createUrlTree(['/login']);
};
