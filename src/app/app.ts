import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GridComponent } from './components/grid/grid.component';
import { ChartComponent } from './components/chart/chart.component';
import { InvestmentFormComponent } from './components/investment-form/investment-form';
import { CommonModule } from '@angular/common';
import { Investment } from './types';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, GridComponent, ChartComponent, InvestmentFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dashboard-app');
  showInvestmentForm = false;

  toggleInvestmentForm(): void {
    this.showInvestmentForm = !this.showInvestmentForm;
  }

  onInvestmentAdded(newInvestment: Investment): void {
    console.log('Investment added from form:', newInvestment);
    this.showInvestmentForm = false;
  }
}
