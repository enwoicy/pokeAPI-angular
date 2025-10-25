export interface PokemonDetail {
  id: number;
  name: string;
  height?: number;
  weight?: number;
  sprites: {
    front_default: string | null;
    other?: any;
  };
  abilities: {
    ability: { name: string };
    is_hidden?: boolean;
    slot?: number;
  }[];
  species: { name: string; url?: string };
  types?: { type: { name: string } }[];
}
