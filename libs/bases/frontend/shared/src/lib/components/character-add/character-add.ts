import { Component, computed, inject, signal } from '@angular/core';
import { DragonballService } from '../../services/dragonball.service';

@Component({
  selector: 'app-character-add',
  templateUrl: './character-add.html',
})
export class CharacterAdd {
  readonly dragonballService = inject(DragonballService);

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
