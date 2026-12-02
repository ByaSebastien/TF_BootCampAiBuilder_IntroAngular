import { Component, inject, Signal } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CartLine } from '../../models/cart.model';
import { MoneyPipe } from '../../pipes/money-pipe';

@Component({
  imports: [MoneyPipe],
  selector: 'app-cart.page',
  styleUrl: './cart.page.scss',
  templateUrl: './cart.page.html',
})
export class CartPage {
  private readonly _cartService = inject(CartService);

  cart: Signal<CartLine[]>;
  total: Signal<number>;

  constructor() {
    this.cart = this._cartService.get();
    this.total = this._cartService.total;
  }

  append(productId: number) {
    this._cartService.append(productId);
  }

  withdraw(productId: number) {
    this._cartService.withdraw(productId);
  }

  remove(productId: number) {
    this._cartService.remove(productId);
  }
}
