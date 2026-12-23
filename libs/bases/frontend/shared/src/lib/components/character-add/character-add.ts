import { Component, computed, model, signal } from '@angular/core';
import { Character } from '../../interfaces/character.interface';

@Component({
  selector: 'app-character-add',
  templateUrl: './character-add.html',
})
export class CharacterAdd {
  readonly characters = model.required<Character[]>();

  readonly character = computed(() => ({
    id: this.characters().length + 1,
    name: signal(''),
    power: signal(0),
  }));

  readonly isValid = computed(
    () => !!(this.character().name() && this.character().power() > 0),
  );
}
