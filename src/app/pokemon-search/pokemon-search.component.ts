import { Component } from '@angular/core';
import { PokeapiService } from '../service/pokeapi.service';

@Component({
  selector: 'app-pokemon-search',
  templateUrl: './pokemon-search.component.html',
  styleUrls: ['./pokemon-search.component.css']
})
export class PokemonSearchComponent {
  searchText: string = '';
  pokemon: any = null;
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private pokeapiService: PokeapiService) {}

  buscarPokemon() {
    const q = this.searchText?.trim().toLowerCase();
    this.errorMessage = '';
    this.pokemon = null;

    if (!q) {
      this.errorMessage = 'Por favor escribe un nombre de Pokémon';
      return;
    }

    this.loading = true;
    this.pokeapiService.getPokemonByName(q).subscribe({
      next: (data) => {
        this.pokemon = {
          name: data.name,
          image: data.sprites?.front_default ?? null,
          height: data.height ?? null,
          weight: data.weight ?? null,
          types: Array.isArray(data.types) ? data.types.map((t: any) => t.type.name) : [],
          abilities: Array.isArray(data.abilities) ? data.abilities.map((a: any) => a.ability.name) : [],
          species: data.species?.name ?? ''
        };
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Pokémon no encontrado 😢';
        this.loading = false;
      }
    });
  }

  getTipos(): string {
    return this.pokemon?.types?.join(', ') || '';
  }

  getHabilidades(): string {
    return this.pokemon?.abilities?.join(', ') || '';
  }
}