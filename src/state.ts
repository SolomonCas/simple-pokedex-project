import process from "node:process";
import { createInterface, type Interface } from "node:readline";

import { PokeAPI, type Pokemon } from "./pokeapi.js";
import { getCommands } from "./command.js";

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  pokedex: Record<string, Pokemon>;
  nextLocationsURL?: string | null;
  previousLocationsURL?: string | null;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });
  const commands = getCommands();
  const pokeapi = new PokeAPI();
  const pokedex = {} as Record<string, Pokemon>;

  return { rl, commands, pokeapi, pokedex };
}
