import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

// ✅ Angular 15+ functional interceptor
export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getToken();

  // Endpoints that DO NOT require auth headers
  const publicEndpoints = [
    '/auth/login',
    '/auth/register',
    '/auth/my-roles',
    '/auth/otp-verification'
  ];

  const isPublic = publicEndpoints.some(endpoint =>
    req.url.includes(endpoint)
  );

  // ✅ Attach token only if endpoint is private
  if (token && !isPublic) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !isPublic) {
        // ✅ Only clear state if a protected endpoint failed
        authService.clearAuthState?.();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
