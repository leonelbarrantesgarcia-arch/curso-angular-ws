import { Component } from '@angular/core';
import { CharacterAdd, CharacterList } from '@bases/shared';

@Component({
  templateUrl: './dragonball-super-page.component.html',
  selector: 'app-dragonball-super',
  imports: [CharacterList, CharacterAdd],
})
export class DragonballSuperPageComponent {}
