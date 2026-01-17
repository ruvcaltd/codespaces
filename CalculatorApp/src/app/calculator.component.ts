import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { CalculatorStore } from './store/calculator.store';
import { CalculatorService } from './services/calculator.service';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.css',
})
export class CalculatorComponent {
  readonly store = inject(CalculatorStore);

  constructor(private calculatorService: CalculatorService) {}

  onDigit(digit: string) {
    this.store.inputDigit(digit);
  }

  onDecimal() {
    this.store.inputDecimal();
  }

  onOperation(operation: string) {
    this.store.performOperation(operation);
  }

  onEquals() {
    this.store.equals();
  }

  onClear() {
    this.store.clear();
  }

  onBackspace() {
    this.store.backspace();
  }
}
