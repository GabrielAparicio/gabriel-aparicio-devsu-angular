import { Product } from '../domain/product.model';
import { FormProductType } from '../schemas';

export function mapProductToFormModel(product: Product): FormProductType {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    logo: product.logo,
    date_release: product.dateRelease,
    date_revision: product.dateRevision,
  };
}

export function mapFormModelToProduct(formProductData: FormProductType): Product {
  return {
    id: formProductData.id,
    name: formProductData.name,
    description: formProductData.description,
    logo: formProductData.logo,
    dateRelease: formProductData.date_release,
    dateRevision: formProductData.date_revision,
  };
}

export function parseLocalDate(dateString: string): Date {
  const [year, month, day] = dateString.split('-').map(Number);

  return new Date(year, month - 1, day);
}

export function startOfLocalDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(value);

  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}
