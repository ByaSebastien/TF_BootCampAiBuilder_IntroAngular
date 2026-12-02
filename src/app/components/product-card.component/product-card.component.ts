import {
  Component,
  input,
  InputSignal,
} from '@angular/core';
import { ProductIndexDto } from '../../models/product.model';
import { MoneyPipe } from '../../pipes/money-pipe';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MoneyPipe, RouterLink],
  selector: 'app-product-card',
  styleUrl: './product-card.component.scss',
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {
  product: InputSignal<ProductIndexDto> = input.required<ProductIndexDto>();
}
