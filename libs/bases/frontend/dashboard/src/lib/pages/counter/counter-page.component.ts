import { Component, signal } from '@angular/core';

@Component({
  templateUrl: './counter-page.component.html',
  styles: `
    button {
      padding: 5px;
      margin: 5px 10px;
      width: 75px;
    }
  `,
})
export class CounterPageComponent {
  readonly counter = signal(10);

  increaseby(value: number) {
    this.counter.update((current) => current + value);
  }

  resetCouter() {
    this.counter.set(0);
  }
}
