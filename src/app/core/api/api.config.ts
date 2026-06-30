import { inject, InjectionToken } from '@angular/core';
import { API_ENDPOINTS } from './api.constants';

export interface ApiConfig {
  readonly urls: {
    BASE_URL: string;
    PRODUCTS_ENDPOINT: string;
    PRODUCT_VERIFICATION_ENDPOINT: string;
  };
}

export const API_CONFIG = new InjectionToken<ApiConfig>('API_CONFIG');

export const provideApiConfig = () => ({
  provide: API_CONFIG,
  useValue: {
    urls: API_ENDPOINTS,
  } satisfies ApiConfig,
});

export function injectApiConfig(): ApiConfig {
  return inject(API_CONFIG);
}
