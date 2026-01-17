import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { computed } from '@angular/core';

interface CalculatorState {
  display: string;
  firstValue: number | null;
  operation: string | null;
  waitingForOperand: boolean;
  result: number | null;
}

const initialState: CalculatorState = {
  display: '0',
  firstValue: null,
  operation: null,
  waitingForOperand: false,
  result: null,
};

export const CalculatorStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ display, result }) => ({
    displayValue: computed(() => display()),
    resultValue: computed(() => result()),
  })),
  withMethods((store) => ({
    inputDigit(digit: string) {
      const currentDisplay = store.display();
      const isWaiting = store.waitingForOperand();
      
      if (isWaiting) {
        patchState(store, { display: digit, waitingForOperand: false });
      } else {
        patchState(store, { display: currentDisplay === '0' ? digit : currentDisplay + digit });
      }
    },
    
    inputDecimal() {
      const currentDisplay = store.display();
      const isWaiting = store.waitingForOperand();
      
      if (isWaiting) {
        patchState(store, { display: '0.', waitingForOperand: false });
      } else if (currentDisplay.indexOf('.') === -1) {
        patchState(store, { display: currentDisplay + '.' });
      }
    },
    
    clear() {
      patchState(store, {
        display: '0',
        firstValue: null,
        operation: null,
        waitingForOperand: false,
        result: null,
      });
    },
    
    performOperation(nextOperation: string) {
      const currentDisplay = store.display();
      const currentValue = parseFloat(currentDisplay);
      const firstValue = store.firstValue();
      const currentOperation = store.operation();
      
      if (firstValue === null) {
        patchState(store, { firstValue: currentValue, operation: nextOperation, waitingForOperand: true });
      } else if (currentOperation && !store.waitingForOperand()) {
        const result = this.calculate(firstValue, currentValue, currentOperation);
        patchState(store, {
          display: result.toString(),
          firstValue: result,
          result,
          operation: nextOperation,
          waitingForOperand: true,
        });
      } else {
        patchState(store, { operation: nextOperation, waitingForOperand: true });
      }
    },
    
    calculate(first: number, second: number, operation: string): number {
      switch (operation) {
        case '+':
          return first + second;
        case '-':
          return first - second;
        case '*':
          return first * second;
        case '/':
          return second !== 0 ? first / second : 0;
        default:
          return second;
      }
    },
    
    equals() {
      const currentDisplay = store.display();
      const currentValue = parseFloat(currentDisplay);
      const firstValue = store.firstValue();
      const currentOperation = store.operation();
      
      if (firstValue !== null && currentOperation && !store.waitingForOperand()) {
        const result = this.calculate(firstValue, currentValue, currentOperation);
        patchState(store, {
          display: result.toString(),
          result,
          firstValue: null,
          operation: null,
          waitingForOperand: true,
        });
      }
    },
    
    backspace() {
      const currentDisplay = store.display();
      if (currentDisplay.length > 1) {
        patchState(store, { display: currentDisplay.slice(0, -1) });
      } else {
        patchState(store, { display: '0' });
      }
    },
  }))
);
