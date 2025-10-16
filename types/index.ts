export type Stock = { symbol: string; shares: number; currentPrice: number; value: number };
export type Coin = { symbol: string; amount: number; currentPrice: number; value: number };

export type Portfolio = {
  stocks: Stock[];
  crypto: Coin[];
};

export type Friend = { id: number; email: string; name: string; totalValue: number };

export type Reply = { id: number; author: string; content: string; timestamp: string };
export type Post = { id: number; author: string; content: string; timestamp: string; likes: number; replies: Reply[] };

export type Variant = 'primary' | 'danger' | 'outline';
