import { Cache } from "./pokecache.js";
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    cache;
    constructor(cacheInterval = 1000 * 60 * 5) {
        this.cache = new Cache(cacheInterval);
    }
    async fetchLocations(pageURL) {
        const url = pageURL ?? PokeAPI.baseURL + "/location-area/";
        const cached = this.cache.get(url);
        if (cached) {
            return cached.val;
        }
        const response = await fetch(url);
        const data = (await response.json());
        this.cache.add(url, data);
        return data;
    }
    async fetchLocation(locationName) {
        const url = PokeAPI.baseURL + `/location-area/${locationName}`;
        const cached = this.cache.get(url);
        if (cached) {
            return cached.val;
        }
        const response = await fetch(url);
        const data = (await response.json());
        this.cache.add(url, data);
        return data;
    }
    async fetchPokemon(pokemon) {
        const url = PokeAPI.baseURL + `/pokemon/${pokemon}`;
        const cached = this.cache.get(url);
        if (cached) {
            return cached.val;
        }
        const response = await fetch(url);
        const data = (await response.json());
        this.cache.add(url, data);
        return data;
    }
}
