export async function commandMap(state) {
    const pokemonArea = await state.pokeapi.fetchLocations(state.nextLocationsURL ?? undefined);
    const size = pokemonArea.count > 20 ? 20 : pokemonArea.count;
    for (let i = 0; i < size; i++) {
        console.log(pokemonArea.results[i].name);
    }
    state.nextLocationsURL = pokemonArea.next;
    state.previousLocationsURL = pokemonArea.previous;
}
export async function commandMapBack(state) {
    const pokemonArea = await state.pokeapi.fetchLocations(state.previousLocationsURL ?? undefined);
    const size = pokemonArea.count > 20 ? 20 : pokemonArea.count;
    for (let i = 0; i < size; i++) {
        console.log(pokemonArea.results[i].name);
    }
    state.nextLocationsURL = pokemonArea.next;
    state.previousLocationsURL = pokemonArea.previous;
}
