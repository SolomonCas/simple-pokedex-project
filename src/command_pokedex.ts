import type { State } from "./state.js";
import type { Pokemon } from "./pokeapi.js";

export async function commandPokedex(state: State): Promise<void> {
  console.log("Your Pokedex");
  const keys = Object.keys(state.pokedex);
  keys.forEach(element => console.log(` - ${element}`));

}
