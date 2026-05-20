export async function commandExplore(state, ...args) {
    if (args.length !== 1) {
        throw new Error("you must provide a location name");
    }
    const pokemonArea = await state.pokeapi.fetchLocation(args[0]);
    console.log(`Exploring ${args[0]}...`);
    console.log("Found Pokemon");
    pokemonArea.pokemon_encounters.forEach(element => console.log(` - ${element.pokemon.name}`));
}
