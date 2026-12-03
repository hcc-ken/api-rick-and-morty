import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { apiRespondeRickAndMorty, CharacterRM } from '../common/models/rick-and-morty.model';
import { environment } from '../environment/environment';

@Service()
export class RickAndMortyService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  //Vendrá paginada
  getCharacters(page: number): Observable<CharacterRM[]> {
    return this.httpClient.get<apiRespondeRickAndMorty>(
      environment.URLBase + '/character?page=' + page).pipe(
        map(response => response.results)
    )
  }

  //vendra con number porque pedimos el num de personajes
  getTotalCharacteres(): Observable<number> {
    return this.httpClient.get<apiRespondeRickAndMorty>(
      environment.URLBase + '/character').pipe( //Pipe sirve para filtrar informacion, para poder operar sobre el Observable
        map(response => response.info.count) //Map transforma un observable, del original a otro.
    )
  }

  getCharacter(id: number): Observable<CharacterRM> {
    return this.httpClient.get<CharacterRM> (
      environment.URLBase + '/character/' + id,
    )
  }
}
