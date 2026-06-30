import { Product } from './product.model';
import { ProductDto, UpdateProductDto } from '../api/products-api.types';

export class ProductMapper {
  static toDomain(dto: ProductDto): Product {
    return {
      id: dto.id,
      name: dto.name,
      description: dto.description,
      logo: dto.logo,
      dateRelease: dto.date_release,
      dateRevision: dto.date_revision,
    };
  }

  static toDto(domain: Product): ProductDto {
    return {
      id: domain.id,
      name: domain.name,
      description: domain.description,
      logo: domain.logo,
      date_release: domain.dateRelease,
      date_revision: domain.dateRevision,
    };
  }

  static toCreateProductDto(product: Product): ProductDto {
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      logo: product.logo,
      date_release: product.dateRelease,
      date_revision: product.dateRevision,
    };
  }

  static toUpdateProductDto(product: Product): UpdateProductDto {
    return {
      name: product.name,
      description: product.description,
      logo: product.logo,
      date_release: product.dateRelease,
      date_revision: product.dateRevision,
    };
  }
}
