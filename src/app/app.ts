import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HandlingStringService } from './services/handling_string_service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('first-app');
  private handling_string = inject(HandlingStringService);

  conteudo_dinamico = signal("c");

  valores: number[] = [1,2,3] 
  
  getValues(){
    return this.valores;
  }

  mudar_conteudo() {
    const upper_string = this.handling_string.toUppercaseString(this.conteudo_dinamico()) 
    this.conteudo_dinamico.set(upper_string);
  }

}
