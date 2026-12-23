import { Component, computed, input, output, signal } from '@angular/core';
import { Character } from '../../interfaces/character.interface';

@Component({
  selector: 'app-character-add',
  templateUrl: './character-add.html',
})
export class CharacterAdd {
  readonly characters = input.required<Character[]>();
  readonly newCharacter = output<Character>();

  readonly character = computed(() => ({
    id: this.characters().length + 1,
    name: signal(''),
    power: signal(0),
  }));

  readonly isValid = computed(
    () => !!(this.character().name() && this.character().power() > 0),
  );
}
