import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'money',
})
export class MoneyPipe implements PipeTransform {
  transform(value: number, sign: 'EUR' | 'US' = 'EUR'): string {
    return `${value.toFixed(2)} ${sign === 'EUR' ? '€' : '$'}`;
    // return value.toFixed(2) + ' €';
  }
}
