import type { State } from "./state.js";
import type { ShallowLocations } from "./pokeapi.js";

export async function commandMap(state: State): Promise<void> {
  const pokemonArea: ShallowLocations = await state.pokeapi.fetchLocations(state.nextLocationsURL ?? undefined);
  const size: number = pokemonArea.count > 20 ? 20: pokemonArea.count;

  for (let i = 0; i < size; i++) {
    console.log(pokemonArea.results[i].name);
  }
  state.nextLocationsURL = pokemonArea.next;
  state.previousLocationsURL = pokemonArea.previous;
}


export async function commandMapBack(state: State): Promise<void> {
  const pokemonArea: ShallowLocations = await state.pokeapi.fetchLocations(state.previousLocationsURL ?? undefined);
  const size: number = pokemonArea.count > 20 ? 20: pokemonArea.count;

  for (let i = 0; i < size; i++) {
    console.log(pokemonArea.results[i].name);
  }
  state.nextLocationsURL = pokemonArea.next;
  state.previousLocationsURL = pokemonArea.previous;

}
