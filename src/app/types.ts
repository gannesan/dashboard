export interface CardInfo {
    title: string;
    value: string;
    icon: string;
    // color: string;
}

export interface GridItem {
    id: number;
    name: string;
    amount: string;
    date: string;
}

export interface ChartData {
  name: string;
  y: number;
}

export interface Investment {
  assetType: string;
  quantity: number;
  purchasePrice: number;
  purchaseDate: string;
}