export interface NavItem {
  label: string;
  icon: string;
  path: string;
}

export interface Trade {
  id: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  openTime: string;
  closeTime: string;
  lots: number;
  openPrice: number;
  closePrice: number;
  profit: number;
}

export interface ChallengePlan {
  name: string;
  price: number;
  profitTarget: number;
  maxDailyLoss: number;
  maxTotalLoss: number;
  leverage: string;
  isPopular?: boolean;
}

export interface ActiveAlgo {
  name: string;
  symbol: string;
  roi: number;
  activeTime: string;
  status: 'active' | 'stopped';
}
