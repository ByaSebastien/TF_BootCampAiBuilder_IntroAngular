import { computed, Service, Signal, signal, WritableSignal } from '@angular/core';
import { CartLine } from '../models/cart.model';
import { ProductDetailsDto } from '../models/product.model';

@Service()
export class CartService {
  private readonly _cartLines: WritableSignal<CartLine[]> = signal([]);

  count = computed(() =>
    this._cartLines()
      .map(cl => cl.quantity)
      .reduce((a, b) => a + b, 0)
  );

  total = computed(() =>
    this._cartLines()
      .map((cl) => cl.product.price * cl.quantity)
      .reduce((a, b) => a + b, 0),
  );

  get(): Signal<CartLine[]> {
    return this._cartLines;
  }

  add(product: ProductDetailsDto) {
    this._cartLines.update((c) => {
      if (c.some((cl) => cl.product.id === product.id)) {
        return c.map((cl) =>
          cl.product.id === product.id
            ? { ...cl, quantity: cl.quantity + 1 }
            : { ...cl },
        );
      }
      return [...c, { product: product, quantity: 1 }];
    });
    console.log(this._cartLines());
  }

  remove(productId: number) {
    this._cartLines.update((c) =>
      c.filter((cl) => cl.product.id !== productId),
    );
  }

  append(productId: number) {
    this._cartLines.update((c) =>
      c.map((cl) =>
        cl.product.id === productId
          ? { ...cl, quantity: cl.quantity + 1 }
          : { ...cl },
      ),
    );
  }

  withdraw(productId: number) {
    this._cartLines.update((c) =>
      c
        .map((cl) =>
          cl.product.id === productId
            ? { ...cl, quantity: cl.quantity - 1 }
            : { ...cl },
        )
        .filter((cl) => cl.quantity > 0),
    );
  }
}
