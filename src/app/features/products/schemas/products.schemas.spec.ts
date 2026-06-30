import { describe, expect, it } from 'vitest';

import { baseFormProductSchema } from './index';

describe('baseFormProductSchema', () => {
  const validProduct = {
    id: 'abc123',
    name: 'Example product',
    description: 'A product used in tests',
    logo: 'logo.png',
    date_release: '2099-01-01',
    date_revision: '2100-01-01',
  };

  it('should accept valid product data', () => {
    const result = baseFormProductSchema.safeParse(validProduct);

    expect(result.success).toBe(true);
  });

  describe('id validation', () => {
    it('should reject an id shorter than 3 characters', () => {
      const result = baseFormProductSchema.safeParse({
        ...validProduct,
        id: 'ab',
      });

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.flatten().fieldErrors.id).toContain(
          'El ID debe tener un minimo de 3 caracteres',
        );
      }
    });

    it('should reject an id longer than 10 characters', () => {
      const result = baseFormProductSchema.safeParse({
        ...validProduct,
        id: '12345678901',
      });

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.flatten().fieldErrors.id).toContain(
          'El ID debe tener un maximo de 10 caracteres',
        );
      }
    });
  });

  describe('name validation', () => {
    it('should reject a name shorter than 5 characters', () => {
      const result = baseFormProductSchema.safeParse({
        ...validProduct,
        name: 'Test',
      });

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.flatten().fieldErrors.name).toContain(
          'El nombre debe tener un minimo de 5 caracteres',
        );
      }
    });

    it('should reject a name longer than 100 characters', () => {
      const result = baseFormProductSchema.safeParse({
        ...validProduct,
        name: 'a'.repeat(101),
      });

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.flatten().fieldErrors.name).toContain(
          'El nombre debe tener un maximo de 100 caracteres',
        );
      }
    });
  });

  describe('description validation', () => {
    it('should reject a description shorter than 10 characters', () => {
      const result = baseFormProductSchema.safeParse({
        ...validProduct,
        description: 'Too short',
      });

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.flatten().fieldErrors.description).toContain(
          'La descripcion debe tener un minimo de 10 caracteres',
        );
      }
    });

    it('should reject a description longer than 200 characters', () => {
      const result = baseFormProductSchema.safeParse({
        ...validProduct,
        description: 'a'.repeat(201),
      });

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.flatten().fieldErrors.description).toContain(
          'La descripcion debe tener un maximo de 200 caracteres',
        );
      }
    });
  });

  describe('logo validation', () => {
    it('should require a logo', () => {
      const result = baseFormProductSchema.safeParse({
        ...validProduct,
        logo: '',
      });

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.flatten().fieldErrors.logo).toContain('Logo es obligatorio');
      }
    });
  });

  describe('date_release validation', () => {
    it('should reject a release date before today', () => {
      const result = baseFormProductSchema.safeParse({
        ...validProduct,
        date_release: '2020-01-01',
      });

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.flatten().fieldErrors.date_release).toContain(
          'la fecha de liberacion debe ser igual o mayor a la fecha actual',
        );
      }
    });

    it('should reject an invalid release date format', () => {
      const result = baseFormProductSchema.safeParse({
        ...validProduct,
        date_release: 'invalid-date',
      });

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.flatten().fieldErrors.date_release).toContain(
          'Formato de fecha no valido',
        );
      }
    });
  });

  describe('date_revision validation', () => {
    it('should require the revision date to be exactly one year after the release date', () => {
      const result = baseFormProductSchema.safeParse({
        ...validProduct,
        date_revision: '2099-12-31',
      });

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.flatten().fieldErrors.date_revision).toContain(
          'La fecha de revision debe ser exactamente un año posterior a la fecha de liberación',
        );
      }
    });

    it('should reject an invalid revision date format', () => {
      const result = baseFormProductSchema.safeParse({
        ...validProduct,
        date_revision: 'invalid-date',
      });

      expect(result.success).toBe(false);

      if (!result.success) {
        expect(result.error.flatten().fieldErrors.date_revision).toContain(
          'Formato de fecha no valido',
        );
      }
    });
  });
});
