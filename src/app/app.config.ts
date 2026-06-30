import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideApiConfig } from './core/api/api.config';
//import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideApiConfig()],
};
