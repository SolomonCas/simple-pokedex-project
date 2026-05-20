import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapBack } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
export function getCommands() {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays location area names and next 20 location areas",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays previous location area names",
            callback: commandMapBack,
        },
        explore: {
            name: "explore",
            description: "Displays the list of all pokemons in a given area. Command `explore <location-area>`",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Catching pokemons. Command `catch <pokemon-name>`",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Displays details of catched pokemon. Command `inspect <pokemon-name>`",
            callback: commandInspect
        },
        pokedex: {
            name: "pokedex",
            description: "Displays all catched pokemons",
            callback: commandPokedex
        }
    };
}
