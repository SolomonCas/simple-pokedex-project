import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cacheInterval: number = 1000 * 60 * 5) {
    this.cache = new Cache(cacheInterval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? PokeAPI.baseURL + "/location-area/";
    const cached = this.cache.get<ShallowLocations>(url);
    
    if (cached) {
      return cached.val;  
    }

    const response = await fetch(url);
    const data = (await response.json()) as ShallowLocations;
    
    this.cache.add(url, data);

    return data;
    
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = PokeAPI.baseURL + `/location-area/${locationName}`;
    const cached = this.cache.get<Location>(url);

    if (cached) {
      return cached.val;
    }

    const response = await fetch(url);
    const data = (await response.json()) as Location;

    this.cache.add(url, data);

    return data;
  }

  async fetchPokemon(pokemon: string): Promise<Pokemon> {
    const url = PokeAPI.baseURL + `/pokemon/${pokemon}`;
    const cached = this.cache.get<Pokemon>(url);

    if (cached) {
      return cached.val;
    }

    const response = await fetch(url);
    const data = (await response.json()) as Pokemon;

    this.cache.add(url, data);

    return data;
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: GenericType[];
};


type GenericType = {
  name: string;
  url: string;
};

export type Location = {
  encounter_method_rates: {
    encounter_method: GenericType;
    version_details: {
      rate: number;
      version: GenericType;
    }[];
  }[];
  game_index: number;
  id: number;
  location: GenericType;
  name: string;
  names: {
    language: GenericType;
    name: string;
  }[];
  pokemon_encounters: {
    pokemon: GenericType;
    version_details: {
      encounter_details: {
        chance: number;
        condition_values: any[];
        max_level: number;
        method: GenericType;
        min_level: number;
      }[];
      max_chance: number;
      version: GenericType;
    }[];
  }[];
};

export type Pokemon = {
  abilities: {
    ability: {
      name: string;
      url: string;
    };
    is_hidden: boolean;
    slot: number;
  }[];
  base_experience: number;
  forms: {
    name: string;
    url: string;
  }[];
  game_indices: {
    game_index: number;
    version: {
      name: string;
      url: string;
    };
  }[];
  height: number;
  held_items: any[];
  id: number;
  is_default: boolean;
  location_area_encounters: string;
  moves: {
    move: {
      name: string;
      url: string;
    };
    version_group_details: {
      level_learned_at: number;
      move_learn_method: {
        name: string;
        url: string;
      };
      version_group: {
        name: string;
        url: string;
      };
    }[];
  }[];
  name: string;
  order: number;
  past_types: any[];
  species: {
    name: string;
    url: string;
  };
  sprites: {
    back_default: string;
    back_female: any;
    back_shiny: string;
    back_shiny_female: any;
    front_default: string;
    front_female: any;
    front_shiny: string;
    front_shiny_female: any;
    other: {
      dream_world: {
        front_default: string;
        front_female: any;
      };
      home: {
        front_default: string;
        front_female: any;
        front_shiny: string;
        front_shiny_female: any;
      };
      official_artwork: {
        front_default: string;
        front_shiny: string;
      };
    };
    versions: {
      [generation: string]: {
        [game: string]: {
          back_default: string;
          back_female?: any;
          back_shiny: string;
          back_shiny_female?: any;
          front_default: string;
          front_female?: any;
          front_shiny: string;
          front_shiny_female?: any;
        };
      };
    };
  };
  stats: {
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }[];
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
  weight: number;
};
