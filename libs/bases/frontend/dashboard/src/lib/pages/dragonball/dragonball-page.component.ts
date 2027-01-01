import { Component, computed, inject } from '@angular/core';
import { dragonballStore } from '@bases/shared';

@Component({
  templateUrl: './dragonball-page.component.html',
})
export class DragonballPageComponent {
  readonly dragonballStore = inject(dragonballStore);
  readonly character = this.dragonballStore.character;
  readonly strongCharacters = computed(() =>
    this.dragonballStore
      .pageCharacters()
      .filter((character) => character.power > 500),
  );
  readonly isValid = this.dragonballStore.isValid;
}
