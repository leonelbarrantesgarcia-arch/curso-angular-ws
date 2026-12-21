import { Component, inject } from '@angular/core';
import { CharacterAdd, CharacterList } from '@bases/shared';
import { DragonballService } from '../../services/dragonball.service';

@Component({
  templateUrl: './dragonball-super-page.component.html',
  selector: 'app-dragonball-super',
  imports: [CharacterList, CharacterAdd],
})
export class DragonballSuperPageComponent {
  readonly dragonballService = inject(DragonballService);
}
