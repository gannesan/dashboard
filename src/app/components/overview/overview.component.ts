import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvestmentService } from '../../services/investment.service';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overview.component.html'
})
export class OverviewComponent implements OnInit {
  cards: any[] = [];

  constructor(private mockService: InvestmentService) { }

  ngOnInit(): void {
    this.mockService.getOverviewData().subscribe(data => {
      this.cards = data;
    });
  }
}