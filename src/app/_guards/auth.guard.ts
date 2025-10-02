import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../_services/auth.service';

// NEW: Convert the guard to a CanActivateFn function.
export const authGuard: CanActivateFn = (route, state) => {
  
  // NEW: Use inject() to get dependencies.
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  } else {
    // Redirect to login page
    router.navigate(['/login']);
    return false;
  }
};