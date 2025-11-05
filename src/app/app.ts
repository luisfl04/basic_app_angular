import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('first-app');

  conteudo_dinamico = signal("Co");

  valores: number[] = [1,2,3] 
  
  getValues(){
    return this.valores;
  }

  mudar_conteudo(event: Event) {
    this.conteudo_dinamico.set(`${event}`);
    console.log(event);
  }

}
