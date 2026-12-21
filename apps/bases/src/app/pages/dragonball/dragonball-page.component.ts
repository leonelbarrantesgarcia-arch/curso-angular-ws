import { Component, computed, signal } from '@angular/core';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  templateUrl: './dragonball-page.component.html',
})
export class DragonballPageComponent {
  readonly name = signal('');
  readonly power = signal(0);

  readonly characters = signal<Character[]>([
    { id: 1, name: 'Goku', power: 9001 },
  ]);

  readonly strongCharacters = computed(() =>
    this.characters().filter((character) => character.power > 500),
  );

  addCharacter() {
    if (!this.name() || !this.power() || this.power() <= 0) {
      return;
    }
    const newCharacter: Character = {
      id: this.characters().length + 1,
      name: this.name(),
      power: this.power(),
    };

    this.characters.update((list) => [...list, newCharacter]);
    this.resetFiels();
  }

  resetFiels() {
    this.name.set('');
    this.power.set(0);
  }
}
