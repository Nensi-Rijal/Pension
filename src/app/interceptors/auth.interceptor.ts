import { HttpErrorResponse, HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

// NEW: This is now a function, not a class.
export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>, 
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  
  // NEW: Use inject() to get dependencies instead of a constructor.
  const authService = inject(AuthService);
  const router = inject(Router);
  
  // Add auth header if token exists
  const token = authService.getToken();
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        // Token expired or invalid
        // NOTE: Logging out should ideally not be done with a subscription here.
        // For simplicity, we'll keep the logic, but navigate directly.
        authService.logout(); // The service itself handles cleanup and navigation
      }
      return throwError(() => error);
    })
  );
};