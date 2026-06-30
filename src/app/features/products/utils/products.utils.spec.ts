import { describe, expect, it } from 'vitest';

import {
  isValidIsoDate,
  mapFormModelToProduct,
  mapProductToFormModel,
  parseLocalDate,
  startOfLocalDay,
} from './index';
import { Product } from '../domain/product.model';
import { FormProductType } from '../schemas';

describe('product utils', () => {
  const product: Product = {
    id: 'prod-1',
    name: 'Example product',
    description: 'A product used in tests',
    logo: 'logo.png',
    dateRelease: '2025-01-01',
    dateRevision: '2026-01-01',
  };

  const formModel: FormProductType = {
    id: 'prod-1',
    name: 'Example product',
    description: 'A product used in tests',
    logo: 'logo.png',
    date_release: '2025-01-01',
    date_revision: '2026-01-01',
  };

  describe('mapProductToFormModel', () => {
    it('should map a Product to a FormProductType', () => {
      expect(mapProductToFormModel(product)).toEqual(formModel);
    });
  });

  describe('mapFormModelToProduct', () => {
    it('should map a FormProductType to a Product', () => {
      expect(mapFormModelToProduct(formModel)).toEqual(product);
    });
  });

  describe('parseLocalDate', () => {
    it('should parse an ISO date string as a local date', () => {
      expect(parseLocalDate('2025-01-20')).toEqual(new Date(2025, 0, 20));
    });

    it('should preserve the year, month and day', () => {
      const date = parseLocalDate('2030-12-31');

      expect(date.getFullYear()).toBe(2030);
      expect(date.getMonth()).toBe(11);
      expect(date.getDate()).toBe(31);
    });
  });

  describe('startOfLocalDay', () => {
    it('should remove the time portion of a date', () => {
      const date = new Date(2025, 0, 20, 15, 45, 30, 500);

      expect(startOfLocalDay(date)).toEqual(new Date(2025, 0, 20));
    });

    it('should preserve the calendar date', () => {
      const date = new Date(2030, 5, 10, 23, 59, 59);

      const result = startOfLocalDay(date);

      expect(result.getFullYear()).toBe(2030);
      expect(result.getMonth()).toBe(5);
      expect(result.getDate()).toBe(10);
      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
      expect(result.getSeconds()).toBe(0);
      expect(result.getMilliseconds()).toBe(0);
    });
  });

  describe('isValidIsoDate', () => {
    it('should return true for a valid ISO date', () => {
      expect(isValidIsoDate('2025-01-01')).toBe(true);
      expect(isValidIsoDate('2024-02-29')).toBe(true);
    });

    it('should return false for an invalid date', () => {
      expect(isValidIsoDate('2025-02-30')).toBe(false);
      expect(isValidIsoDate('2025-13-01')).toBe(false);
      expect(isValidIsoDate('2025-00-01')).toBe(false);
    });

    it('should return false for an invalid format', () => {
      expect(isValidIsoDate('invalid')).toBe(false);
      expect(isValidIsoDate('2025/01/01')).toBe(false);
      expect(isValidIsoDate('01-01-2025')).toBe(false);
      expect(isValidIsoDate('2025-1-1')).toBe(false);
      expect(isValidIsoDate('')).toBe(false);
    });
  });
});
