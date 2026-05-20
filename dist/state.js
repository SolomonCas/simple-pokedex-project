import process from "node:process";
import { createInterface } from "node:readline";
import { PokeAPI } from "./pokeapi.js";
import { getCommands } from "./command.js";
export function initState() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    const commands = getCommands();
    const pokeapi = new PokeAPI();
    const pokedex = {};
    return { rl, commands, pokeapi, pokedex };
}
