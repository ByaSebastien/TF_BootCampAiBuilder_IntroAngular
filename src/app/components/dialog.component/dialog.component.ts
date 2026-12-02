import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dialog',
  styleUrl: './dialog.component.scss',
  templateUrl: './dialog.component.html',
})
export class DialogComponent {

  productName: InputSignal<string> = input.required<string>();
  confirm: OutputEmitterRef<boolean> = output<boolean>();

  confirmOrCancel(isOk: boolean): void {
    this.confirm.emit(isOk);
  }
}
