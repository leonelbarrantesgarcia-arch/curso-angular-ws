import { Component, computed, signal } from '@angular/core';
import { Character } from '@bases/shared';

@Component({
  templateUrl: './dragonball-page.component.html',
})
export class DragonballPageComponent {
  readonly resetCharacter = signal(true);

  readonly character = computed(() => {
    void this.resetCharacter();
    return {
      id: Math.random() * 100000,
      name: signal(''),
      power: signal(0),
    };
  });

  readonly characters = signal<Character[]>([
    { id: 1, name: 'Goku', power: 9001 },
  ]);

  readonly strongCharacters = computed(() =>
    this.characters().filter((character) => character.power > 500),
  );

  readonly isValid = computed(
    () => !!(this.character().name() && this.character().power() > 0),
  );
}
