import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { Character } from '../interfaces/character.interface';
import { computed, signal } from '@angular/core';

interface dragonballStoreState {
  resetCharacter: boolean;
  characters: Character[];
}

export const dragonballStore = signalStore(
  { providedIn: 'root' },
  withState<dragonballStoreState>({
    resetCharacter: true,
    characters: [],
  }),
  withComputed((store) => ({
    longitudDeLaLista: computed(() => store.characters().length),
    createCharacter: computed(() => {
      void store.resetCharacter();
      return {
        id: Math.random() * 100000,
        name: signal(''),
        power: signal(0),
      };
    }),
  })),
  withMethods((store) => ({
    loadFromLocalStorage: (): Character[] => {
      const characters = localStorage.getItem('characters');
      return characters ? JSON.parse(characters) : [];
    },
    reset: () => patchState(store, { resetCharacter: !store.resetCharacter() }),
  })),
  withHooks({
    onInit(store) {
      console.log('se inicializo');
      patchState(store, { characters: store.loadFromLocalStorage() });
    },
  }),
);
