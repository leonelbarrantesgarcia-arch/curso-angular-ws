import { Component, computed, inject, input } from '@angular/core';
import { dragonballStore } from '../../store/dragonball.store';

@Component({
  selector: 'app-character-list',
  templateUrl: './character-list.html',
})
export class CharacterList {
  readonly dragonballStore = inject(dragonballStore);

  readonly listName = input.required<string>();

  readonly strongCharacters = computed(() =>
    this.dragonballStore
      .characters()
      .filter((character) => character.power > 500),
  );
}
