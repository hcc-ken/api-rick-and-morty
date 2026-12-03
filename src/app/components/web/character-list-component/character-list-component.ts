import {Component, inject, signal} from '@angular/core';
import {RickAndMortyService} from "../../../services/rick-and-morty-service";
import {rxResource, toSignal} from "@angular/core/rxjs-interop";
import {NgbPagination} from "@ng-bootstrap/ng-bootstrap";
import {RouterLink} from "@angular/router";

@Component({
  imports: [
    NgbPagination,
    RouterLink
  ],
  selector: 'app-character-list-component',
  styleUrl: './character-list-component.css',
  templateUrl: './character-list-component.html',
})
export class CharacterListComponent {
  private readonly rmService: RickAndMortyService = inject(RickAndMortyService);
  currentPage = signal<number>(1); //Controlar página

  totalPages = toSignal(this.rmService.getTotalCharacteres(), {initialValue: 1});

  resourcesCharacters = rxResource({
    params: () => ({page: this.currentPage()}),
    stream: ({params}) => this.rmService.getCharacters(params.page)
  })
}
