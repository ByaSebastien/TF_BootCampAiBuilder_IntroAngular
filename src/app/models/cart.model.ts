import { ProductDetailsDto } from './product.model';

export interface CartLine {
  product: ProductDetailsDto;
  quantity: number;
}
