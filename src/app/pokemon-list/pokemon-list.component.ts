import { Component, OnInit } from '@angular/core';
import { PokeapiService } from '../service/pokeapi.service';

@Component({
  selector: 'app-pokemon-list',
  templateUrl: './pokemon-list.component.html',
  styleUrls: ['./pokemon-list.component.css']
})
export class PokemonListComponent implements OnInit {
  pokemonList: any[] = [];
  errorMessage: string = '';

  constructor(private pokeapiService: PokeapiService) {}

  ngOnInit(): void {
    this.loadFirst();
  }

  loadFirst() {
    this.pokeapiService.getPokemonList(0, 20).subscribe({
      next: (data) => {
        this.pokemonList = data.results;
      },
      error: () => {
        this.errorMessage = 'No se pudieron cargar los Pokémon 😢';
      }
    });
  }
}
