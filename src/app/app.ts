import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddFivePipe } from './add-five-pipe';

interface Cat {
  name: string;
  age: number;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, AddFivePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  message = 'hello';
  today = new Date();
  number = 10;

  cats: Cat[] = [
    { name: 'Барсик', age: 2 },
    { name: 'Мурка', age: 3 },
    { name: 'Рыжик', age: 1 }
  ];
}