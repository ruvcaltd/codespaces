import { Component } from '@angular/core';
import { CalculatorComponent } from './calculator.component';

@Component({
  selector: 'app-root',
  imports: [CalculatorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
