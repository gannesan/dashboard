import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as Highcharts from 'highcharts';
import { HighchartsChartComponent } from 'highcharts-angular';
import { ChartConstructorType } from 'highcharts-angular';
import { InvestmentService } from '../../services/investment.service';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [CommonModule, HighchartsChartComponent],
  templateUrl: './chart.component.html',
  styleUrl: './chart.component.scss',
})
export class ChartComponent implements OnInit {
  Highcharts: typeof Highcharts = Highcharts;
  chartOptions1: Highcharts.Options = {};
  chartOptions2: Highcharts.Options = {};
  chartConstructor: ChartConstructorType = 'chart';

  constructor(private investmentService: InvestmentService) {}

  ngOnInit(): void {
    this.investmentService.investments$
      .pipe(
        map((investments) => {
          const aggregatedData = investments.reduce((acc, investment) => {
            const totalValue = investment.quantity * investment.purchasePrice;
            acc.push({ name: investment.assetType, y: totalValue });
            return acc;
          }, [] as { name: string; y: number }[]);
          return aggregatedData;
        })
      )
      .subscribe((chartData) => {
        this.chartOptions1 = {
          chart: {
            type: 'pie',
            height: 300,
          },
          title: {
            text: 'Investment Distribution',
          },
          series: [
            {
              type: 'pie',
              name: 'Value',
              data: chartData,
            },
          ],
        };
      });

    this.chartOptions2 = {
      chart: {
        type: 'line',
        height: 300,
      },
      title: {
        text: 'Performance Trends',
      },
      subtitle: {
        text: 'Portfolio performance vs benchmark over time',
      },
      xAxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
        ],
      },
      yAxis: {
        title: {
          text: 'Value',
        },
      },
      series: [
        {
          type: 'line',
          name: 'Portfolio',
          data: [100, 110, 105, 120, 115, 130, 125, 140, 135, 150, 145, 160],
        },
        {
          type: 'line',
          name: 'Benchmark',
          data: [100, 105, 103, 110, 108, 115, 112, 120, 118, 125, 122, 130],
        },
      ],
    };
  }
}
