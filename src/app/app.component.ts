import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormularioComponent } from "./formulario/formulario.component";
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormularioComponent, MatToolbarModule, MatButtonModule, MatIconModule, MatCardModule, MatChipsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  longText = `The Shiba Inu is the smallest of the six original and distinct spitz breeds of dog
  from Japan. A small, agile dog that copes very well with mountainous terrain, the Shiba Inu was
  originally bred for hunting.`;
  title = 'ProyectoAngular1';

  nombre:string = "Rafa";
  edad:number = 28;
  imagenURL:string = "https://cdn.artstation.com/p/thumbnails/000/108/275/thumb.jpg";
  
  gruposMusicales:string[] = ["Panic! At The Disco", "Saint Motel", "Phoenix", "I-dle", "BBNO$" , "Zoé", "Vance Joy", "Artic Monkys", "CLUBZ"];
}
