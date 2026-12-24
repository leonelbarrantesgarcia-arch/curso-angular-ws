import { Component, computed, inject, input } from '@angular/core';
import { DragonballService } from '../../services/dragonball.service';

@Component({
  selector: 'app-character-list',
  templateUrl: './character-list.html',
})
export class CharacterList {
  readonly dragonballService = inject(DragonballService);

  readonly listName = input.required<string>();

  readonly strongCharacters = computed(() =>
    this.dragonballService
      .characters()
      .filter((character) => character.power > 500),
  );
}
