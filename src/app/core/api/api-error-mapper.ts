import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import { AppError } from './api.error.types';

interface ApiErrorResponse {
  name?: string;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ApiErrorMapper {
  map(error: unknown): AppError {
    if (!(error instanceof HttpErrorResponse)) {
      return {
        code: 'UNKNOWN',
        message: 'An unexpected error occurred',
      };
    }

    if (error.status === 0) {
      return {
        code: 'NETWORK_ERROR',
        message: 'Unable to reach the server',
      };
    }

    const apiError = error.error as ApiErrorResponse | null;

    switch (error.status) {
      case 400:
        return {
          code: 'VALIDATION_ERROR',
          message: apiError?.message ?? 'The submitted data is invalid',
        };

      case 404:
        return {
          code: 'NOT_FOUND',
          message: apiError?.message ?? 'The requested resource was not found',
        };

      default:
        return {
          code: 'UNKNOWN',
          message: apiError?.message ?? 'An unexpected error occurred',
        };
    }
  }
}
