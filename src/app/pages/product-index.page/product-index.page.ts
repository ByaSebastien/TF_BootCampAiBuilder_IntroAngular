import { Component, inject, Signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductIndexDto } from '../../models/product.model';
import { ProductCardComponent } from '../../components/product-card.component/product-card.component';

@Component({
  imports: [ProductCardComponent],
  styleUrl: './product-index.page.scss',
  templateUrl: './product-index.page.html',
})
export class ProductIndexPage {
  private readonly _productService = inject(ProductService);

  products: Signal<ProductIndexDto[]>;

  constructor() {
    this.products = this._productService.findAll();
  }
}
