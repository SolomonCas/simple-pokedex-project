import type { State } from "./state.js";
import type { Pokemon } from "./pokeapi.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
  if (args.length !== 1) {
    throw new Error("you must provide what pokemon to catch");
  }

  const pokemon: Pokemon = state.pokedex[args[0]];

  if (!pokemon) {
    console.log("you have not caught that pokemon");
    return;
  }

  console.log(`Name: ${pokemon.name}\nHeight: ${pokemon.height}\nWeight: ${pokemon.weight}\nStats:`);
  pokemon.stats.forEach(element => console.log(`  -${element.stat.name}: ${element.base_stat}`));
  console.log("Types:");
  pokemon.types.forEach(element => console.log(`  -${element.type.name}`));
}
