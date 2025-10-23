
export type CurrencyPair = 'EUR/USD' | 'USD/JPY' | 'GBP/USD' | 'AUD/USD' | 'USD/CAD';
export type Timeframe = '1H' | '4H' | '1D';
export type Signal = 'BUY' | 'SELL' | 'HOLD';

export interface TechnicalIndicator {
  name: string;
  signal: string;
}

export interface TechnicalAnalysis {
  signal: Signal;
  confidence: number;
  reasoning: {
    summary: string;
    indicators: TechnicalIndicator[];
  };
}

export interface NewsItem {
  title: string;
  summary: string;
  impact: 'Positive' | 'Negative' | 'Neutral';
  url: string;
}

export interface FundamentalAnalysis {
  news: NewsItem[];
  summary: string;
}

export interface MarketSentiment {
  buy_percentage: number;
  sell_percentage: number;
}

export interface AnalysisResult {
  technical: TechnicalAnalysis | null;
  fundamental: FundamentalAnalysis | null;
  sentiment: MarketSentiment | null;
}
