import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvestmentService } from '../../services/investment.service';
import { GridItem } from '../../types';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './grid.component.html',
})
export class GridComponent implements OnInit {
  gridItems: GridItem[] = [];

  constructor(private investmentService: InvestmentService) {}

  ngOnInit(): void {
    this.investmentService.investments$
      .pipe(
        map((investments) =>
          investments.map(
            (inv, index) =>
              ({
                id: index + 1,
                name: inv.assetType,
                amount: (inv.purchasePrice * inv.quantity).toFixed(2),
                date: inv.purchaseDate,
              } as GridItem)
          )
        )
      )
      .subscribe((mappedGridItems) => {
        this.gridItems = mappedGridItems;
      });
  }
}
