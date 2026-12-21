import { Component, computed, input } from '@angular/core';
import type { Character } from '../../../interfaces/character.interface';

@Component({
  selector: 'dragonball-character-list',
  templateUrl: './character-list.html',
})
export class CharacterList {
  readonly characters = input.required<Character[]>();
  readonly listName = input.required<string>();

  readonly strongCharacters = computed(() =>
    this.characters().filter((character) => character.power > 500),
  );
}
