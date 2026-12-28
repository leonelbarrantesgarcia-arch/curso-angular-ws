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
}

export const dragonballStore = signalStore(
  { providedIn: 'root' },
  withState<dragonballStoreState>({
    characters: [],
  }),
  withComputed((store) => ({
    longitudDeLaLista: computed(() => store.characters().length),
  })),
  withMethods(() => ({
    loadFromLocalStorage: (): Character[] => {
      const characters = localStorage.getItem('characters');
      return characters ? JSON.parse(characters) : [];
    },
    //add: () => ({
    //}),
  })),
  withHooks({
    onInit(store) {
      console.log('se inicializo');
      patchState(store, { characters: store.loadFromLocalStorage() });
    },
  }),
);
