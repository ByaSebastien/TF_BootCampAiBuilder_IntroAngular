import {
  Component,
  inject,
  signal,
  Signal,
  WritableSignal,
} from '@angular/core';
import { ProductDetailsDto } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MoneyPipe } from '../../pipes/money-pipe';
import { DialogComponent } from '../../components/dialog.component/dialog.component';
import { CartService } from '../../services/cart.service';

@Component({
  imports: [RouterLink, MoneyPipe, DialogComponent],
  styleUrl: './product-details.page.scss',
  templateUrl: './product-details.page.html',
})
export class ProductDetailsPage {
  private readonly _productService = inject(ProductService);
  private readonly _cartService = inject(CartService);
  private readonly _ar = inject(ActivatedRoute);
  private readonly _router = inject(Router);

  id: number;

  product!: Signal<ProductDetailsDto>;
  askDelete: WritableSignal<boolean> = signal(false);

  constructor() {
    this.id = +this._ar.snapshot.params['id'];
    this.product = this._productService.findById(this.id);
  }

  askDeletion(): void {
    this.askDelete.set(true);
  }

  handleConfirm(isOk: boolean): void {
    if(isOk) {
      this._productService.delete(this.product().id);
      this._router.navigate(['/product']);
    }
    this.askDelete.set(false);
  }

  addToCart(): void {
    this._cartService.add(this.product());
  }
}
