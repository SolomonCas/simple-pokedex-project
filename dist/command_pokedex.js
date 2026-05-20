export async function commandPokedex(state) {
    if (state.pokedex == null) {
        throw new Error("you have not caught any pokemons yet");
    }
    console.log("Your Pokedex");
    const keys = Object.keys(state.pokedex);
    keys.forEach(element => console.log(` - ${element}`));
}
