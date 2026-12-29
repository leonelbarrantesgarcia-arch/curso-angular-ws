import { Component, computed, inject } from '@angular/core';
import { DragonballService } from '../../services/dragonball.service';
import { dragonballStore } from '../../store/dragonball.store';

@Component({
  selector: 'app-character-add',
  templateUrl: './character-add.html',
  providers: [],
})
export class CharacterAdd {
  readonly dragonballService = inject(DragonballService);
  readonly dragonballStore = inject(dragonballStore);

  readonly character = this.dragonballStore.createCharacter;

  readonly isValid = computed(
    () => !!(this.character().name() && this.character().power() > 0),
  );
}
