import type { State } from "./state.js";
import type { Pokemon } from "./pokeapi.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length !== 1) {
    throw new Error("you must provide what pokemon to catch");
  }

  console.log(`Throwing a Pokeball at ${args[0]}...`);
  
  const pokemon: Pokemon = await state.pokeapi.fetchPokemon(args[0]);

  let catchChance = 1 - pokemon.base_experience / 300;
  catchChance = Math.max(0.1, Math.min(0.9, catchChance));

  const roll = Math.random();

  if (roll < catchChance) {
    console.log(`${args[0]} escaped!`);
    return;
  }

  state.pokedex[args[0]] = pokemon;
  console.log(`${args[0]} was caught!`);
}
