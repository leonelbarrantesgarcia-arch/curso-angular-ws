import { Component, computed, input, output, signal } from '@angular/core';
import { Character } from '../../interfaces/character.interface';

@Component({
  selector: 'app-character-add',
  templateUrl: './character-add.html',
})
export class CharacterAdd {
  readonly nextId = input.required<number>();
  readonly newCharacter = output<Character>();

  readonly name = signal('');
  readonly power = signal(0);

  readonly isValid = computed(() => !!(this.name() && this.power() > 0));
  readonly character = computed<Character>(() => ({
    id: this.nextId(),
    name: this.name(),
    power: this.power(),
  }));
}
