import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CalculationRequest {
  first: number;
  second: number;
  operation: string;
}

export interface CalculationResponse {
  result?: number;
  error?: string;
}

@Injectable({
  providedIn: 'root',
})
export class CalculatorService {
  private readonly apiUrl = 'https://localhost:7093/api/calculator';

  constructor(private http: HttpClient) {}

  calculate(request: CalculationRequest): Observable<CalculationResponse> {
    return this.http.post<CalculationResponse>(`${this.apiUrl}/calculate`, request);
  }
}
