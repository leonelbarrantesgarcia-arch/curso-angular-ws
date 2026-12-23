import { computed, effect, Injectable, signal } from '@angular/core';
import { Character } from '@bases/shared';

const loadFromLocalStorage = (): Character[] => {
  const characters = localStorage.getItem('characters');

  return characters ? JSON.parse(characters) : [];
};

@Injectable({ providedIn: 'root' })
export class DragonballService {
  readonly characters = signal<Character[]>(loadFromLocalStorage());

  readonly nextId = computed(() => this.characters().length + 1);

  readonly saveToLocalStorage = effect(() => {
    localStorage.setItem('characters', JSON.stringify(this.characters()));
  });

  addCharacter(character: Character) {
    this.characters.update((list) => [...list, character]);
  }
}
