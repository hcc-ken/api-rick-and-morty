import {Component, inject, input, numberAttribute} from '@angular/core';
import {RickAndMortyService} from "../../../services/rick-and-morty-service";
import {rxResource} from "@angular/core/rxjs-interop";

@Component({
  imports: [],
  selector: 'app-character-detail-component',
  styleUrl: './character-detail-component.css',
  templateUrl: './character-detail-component.html',
})
export class CharacterDetailComponent {
  id = input.required({transform: numberAttribute});
  private readonly rmService: RickAndMortyService = inject(RickAndMortyService);

  resourceCharacter = rxResource({
    params: () => ({idChar: this.id()}),
    stream: ({params}) =>
        this.rmService.getCharacter(params.idChar)
  })
}
