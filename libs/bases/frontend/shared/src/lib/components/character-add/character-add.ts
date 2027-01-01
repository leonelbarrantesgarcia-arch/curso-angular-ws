import { Component, inject } from '@angular/core';
import { dragonballStore } from '../../store/dragonball.store';

@Component({
  selector: 'app-character-add',
  templateUrl: './character-add.html',
})
export class CharacterAdd {
  readonly dragonballStore = inject(dragonballStore);

  readonly character = this.dragonballStore.character;

  readonly isValid = this.dragonballStore.isValid;
}
