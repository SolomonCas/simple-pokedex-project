import type { State } from "./state.js";
import type { Location } from "./pokeapi.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  if (args.length !== 1) {
    throw new Error("you must provide a location name");
  }
  
  const pokemonArea: Location = await state.pokeapi.fetchLocation(args[0]);

  console.log(`Exploring ${args[0]}...`);
  console.log("Found Pokemon");
  pokemonArea.pokemon_encounters.forEach(element => console.log(` - ${element.pokemon.name}`));

}
