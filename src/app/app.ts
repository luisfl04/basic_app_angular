import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NgClass} from '@angular/common';
import { NgStyle } from '@angular/common';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    NgClass,
    RouterOutlet,
    NgStyle,
    NgIf,
    FormsModule,
    NgFor
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  state = signal(true);
  mostrarCoresEscuras = false;

  constructor(){
    this.setStylesOfTitle();
  }

  stylesOfTitle: Record<string, string> = {}

  toggleState(){  
    if(this.state() == true){
      this.state.set(false);
      this.setStylesOfTitle();
    }
    else{
      this.state.set(true)
      this.setStylesOfTitle();
    }
      
  }

  setStylesOfTitle(){
    this.stylesOfTitle = {
      'font-size': this.state() ? '20px' : '10px',
      'color': this.state() ? 'blue': 'red',
    }
  }

  cores: string[] = ["Preto", "Cinza", "Amarelo", "Azul"]

}
