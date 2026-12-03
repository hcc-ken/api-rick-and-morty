import { Routes } from '@angular/router';
import {ErrorComponent} from "./components/web/error-component/error-component";
import {HomeComponent} from "./components/web/home-component/home-component";
import {CharacterListComponent} from "./components/web/character-list-component/character-list-component";
import {CharacterDetailComponent} from "./components/web/character-detail-component/character-detail-component";

export const routes: Routes = [
    {path: '', redirectTo: '/home', pathMatch: 'full'}, //Podemos obersvar que estas rutas estan en la carpeta web
    {path: 'home', component: HomeComponent},
    {path: 'character/list', component: CharacterListComponent},
    {path: 'character/detail/:id', component: CharacterDetailComponent},
    {path: '**', component: ErrorComponent, pathMatch: 'full'},
];
