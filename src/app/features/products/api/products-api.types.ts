export interface ProductDto {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
}

export interface CreateProductDto {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
}

export type UpdateProductDto = Omit<CreateProductDto, 'id'>;

export interface ProductsResponseDto {
  data: ProductDto[];
}

export interface ProductResponseDto {
  data: ProductDto;
  message: string;
}

export interface DeleteProductResponseDto {
  message: string;
}
