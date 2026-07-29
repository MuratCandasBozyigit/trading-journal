export type Profile = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  consent_given_at: string | null;
  consent_version: string | null;
  data_sharing_enabled: boolean;
  currency: string;
  timezone: string;
  locale: string;
  created_at: string;
  updated_at: string;
};

export type Trade = {
  id: string;
  user_id: string;
  symbol: string;
  direction: "long" | "short";
  market_type: string;
  account_type: string;
  entry_price: number;
  exit_price: number | null;
  quantity: number;
  leverage: number;
  stop_loss: number | null;
  take_profit: number | null;
  commission: number;
  swap: number;
  pnl: number | null;
  pnl_percent: number | null;
  timeframe: string | null;
  strategy_tag: string | null;
  setup_type: string | null;
  emotion: string | null;
  notes: string | null;
  status: "open" | "closed";
  opened_at: string;
  closed_at: string | null;
  deleted_at: string | null;
  deleted_by_user: boolean;
  created_at: string;
  updated_at: string;
};

export type UserTheme = {
  id: string;
  user_id: string;
  name: string;
  colors: Record<string, string>;
  is_active: boolean;
  created_at: string;
};

export type Donation = {
  id: string;
  user_id: string | null;
  amount: number;
  currency: string;
  status: string;
  paytr_transaction_id: string | null;
  merchant_oid: string | null;
  created_at: string;
};

export type TradeFormData = {
  symbol: string;
  direction: "long" | "short";
  market_type: string;
  account_type: string;
  entry_price: number;
  exit_price?: number;
  quantity: number;
  leverage: number;
  stop_loss?: number;
  take_profit?: number;
  commission: number;
  swap: number;
  timeframe?: string;
  strategy_tag?: string;
  setup_type?: string;
  emotion?: string;
  notes?: string;
  status: "open" | "closed";
  opened_at: string;
  closed_at?: string;
};

export type DashboardStats = {
  totalTrades: number;
  openTrades: number;
  closedTrades: number;
  winRate: number;
  totalPnl: number;
  avgPnl: number;
  avgRR: number;
  maxDrawdown: number;
  currentStreak: number;
  streakType: "win" | "loss" | "none";
  todayPnl: number;
  weekPnl: number;
  monthPnl: number;
};
