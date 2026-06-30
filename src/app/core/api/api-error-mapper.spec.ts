import { HttpErrorResponse } from '@angular/common/http';
import { beforeEach, describe, expect, it } from 'vitest';

import { ApiErrorMapper } from './api-error-mapper';

describe('ApiErrorMapper', () => {
  let mapper: ApiErrorMapper;

  beforeEach(() => {
    mapper = new ApiErrorMapper();
  });

  it('maps non-HTTP errors to an unknown error', () => {
    expect(mapper.map(new Error('boom'))).toEqual({
      code: 'UNKNOWN',
      message: 'An unexpected error occurred',
    });
  });

  it('maps network errors', () => {
    const error = new HttpErrorResponse({
      status: 0,
    });

    expect(mapper.map(error)).toEqual({
      code: 'NETWORK_ERROR',
      message: 'Unable to reach the server',
    });
  });

  describe('400 Bad Request', () => {
    it('uses the API error message when provided', () => {
      const error = new HttpErrorResponse({
        status: 400,
        error: {
          message: 'Product ID already exists',
        },
      });

      expect(mapper.map(error)).toEqual({
        code: 'VALIDATION_ERROR',
        message: 'Product ID already exists',
      });
    });

    it('uses the default validation message when the API does not provide one', () => {
      const error = new HttpErrorResponse({
        status: 400,
        error: {},
      });

      expect(mapper.map(error)).toEqual({
        code: 'VALIDATION_ERROR',
        message: 'The submitted data is invalid',
      });
    });
  });

  describe('404 Not Found', () => {
    it('uses the API error message when provided', () => {
      const error = new HttpErrorResponse({
        status: 404,
        error: {
          message: 'Product not found',
        },
      });

      expect(mapper.map(error)).toEqual({
        code: 'NOT_FOUND',
        message: 'Product not found',
      });
    });

    it('uses the default not found message when the API does not provide one', () => {
      const error = new HttpErrorResponse({
        status: 404,
        error: {},
      });

      expect(mapper.map(error)).toEqual({
        code: 'NOT_FOUND',
        message: 'The requested resource was not found',
      });
    });
  });

  describe('unexpected HTTP errors', () => {
    it('uses the API error message when provided', () => {
      const error = new HttpErrorResponse({
        status: 500,
        error: {
          message: 'Internal server error',
        },
      });

      expect(mapper.map(error)).toEqual({
        code: 'UNKNOWN',
        message: 'Internal server error',
      });
    });

    it('uses the default message when the API does not provide one', () => {
      const error = new HttpErrorResponse({
        status: 500,
        error: {},
      });

      expect(mapper.map(error)).toEqual({
        code: 'UNKNOWN',
        message: 'An unexpected error occurred',
      });
    });
  });
});
