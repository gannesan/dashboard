import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { CardInfo, Investment } from '../types';

@Injectable({
  providedIn: 'root'
})
export class InvestmentService {
  private investmentsSubject: BehaviorSubject<Investment[]>;
  public investments$: Observable<Investment[]>;
  private gain = 637;

  constructor() {
    const defaultInvestments: Investment[] = [
      { assetType: 'Stock', quantity: 10, purchasePrice: 150.75, purchaseDate: '2023-01-15' },
      { assetType: 'Bond', quantity: 5, purchasePrice: 1000, purchaseDate: '2022-11-01' },
      { assetType: 'Crypto', quantity: 0.5, purchasePrice: 30000, purchaseDate: '2023-03-20' },
    ];
    this.investmentsSubject = new BehaviorSubject<Investment[]>(defaultInvestments);
    this.investments$ = this.investmentsSubject.asObservable();
  }

  addInvestment(investment: Investment): void {
    const currentInvestments = this.investmentsSubject.value;
    this.investmentsSubject.next([...currentInvestments, investment]);
  }

  getOverviewData(): Observable<CardInfo[]> {
    return of( [
        { title: 'Total Portfolio Value', value: (this.calculateTotalInvestments() + this.gain).toFixed(2), icon: 'fas fa-dollar-sign' },
        { title: 'Total Gain/Loss', value: `+$${this.gain}`, icon: 'fas fa-chart-line' },
        { title: 'Return', value: '13.67%', icon: 'fas fa-percent' },
        { title: 'Total Investments', value: this.calculateTotalInvestments().toFixed(2), icon: 'fas fa-dollar-sign' },
      ]
    )
  }
  calculateAveragePurchasePrice(): any {
    const total = this.investmentsSubject.value
      .reduce((sum, inv) => sum + inv.purchasePrice, 0);
    return (total / this.investmentsSubject.value.length).toFixed(2);
  }

  calculateTotalInvestments(): any {
    return this.investmentsSubject.value
      .reduce((total, inv) => total + (inv.quantity * inv.purchasePrice), 0);
  }
}