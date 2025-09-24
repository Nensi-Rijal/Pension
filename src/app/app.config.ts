import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';

// Services
import { AuthService } from './services/auth.service';
import { DeviceService } from './services/device.service';

// FIX: Import the functional interceptor.
import { authInterceptor } from './interceptors/auth.interceptor';
import { SharedModule } from './shared/shared-module';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimations(),

    // FIX: Pass the functional interceptor to withInterceptors.
    provideHttpClient(withInterceptors([authInterceptor])),
    importProvidersFrom(SharedModule),

    // Provides your application-wide services.
    // Guards are no longer provided here.
    AuthService,
    DeviceService,
  ],
};
