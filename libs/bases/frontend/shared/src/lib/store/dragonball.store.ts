import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { Character } from '../interfaces/character.interface';
import { computed } from '@angular/core';

interface dragonballStoreState {
  characters: Character[];
  character: Character;
}

export const dragonballStore = signalStore(
  { providedIn: 'root' },
  withState<dragonballStoreState>({
    characters: [],
    character: { id: 0, name: '', power: 0 },
  }),
  withComputed((store) => ({
    longitudDeLaLista: computed(() => store.characters().length),
    isValid: computed(
      () => !!store.character().name && store.character().power > 0,
    ),
  })),
  withMethods((store) => ({
    loadFromLocalStorage: (): Character[] => {
      const characters = localStorage.getItem('characters');
      return characters ? JSON.parse(characters) : [];
    },
    setName: (name: string) =>
      patchState(store, { character: { ...store.character(), name } }),
    setPower: (power: number) =>
      patchState(store, { character: { ...store.character(), power } }),
    reset: () =>
      patchState(store, { character: { id: 0, name: '', power: 0 } }),
    addCharacter: (character: Character) => {
      patchState(store, {
        characters: [
          ...store.characters(),
          { ...character, id: Math.random() * 100000 },
        ],
      });
      localStorage.setItem('characters', JSON.stringify(store.characters()));
    },
  })),
  withHooks({
    onInit(store) {
      console.log('se inicializo');
      patchState(store, { characters: store.loadFromLocalStorage() });
    },
  }),
);
