import { Component, computed, inject, signal } from '@angular/core';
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

  readonly resetCharacter = signal(true);

  readonly character = computed(() => {
    void this.resetCharacter();
    return {
      id: Math.random() * 100000,
      name: signal(''),
      power: signal(0),
    };
  });

  readonly isValid = computed(
    () => !!(this.character().name() && this.character().power() > 0),
  );
}
