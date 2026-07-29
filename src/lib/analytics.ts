import type { Trade } from "./types";

export function computeStats(trades: Trade[]) {
  const closed = trades.filter((t) => t.status === "closed" && t.pnl !== null);
  const open = trades.filter((t) => t.status === "open");
  const wins = closed.filter((t) => (t.pnl ?? 0) > 0);
  const losses = closed.filter((t) => (t.pnl ?? 0) < 0);

  const totalPnl = closed.reduce((s, t) => s + (t.pnl ?? 0), 0);
  const avgPnl = closed.length ? totalPnl / closed.length : 0;
  const winRate = closed.length ? (wins.length / closed.length) * 100 : 0;

  const rrValues = closed
    .filter((t) => t.stop_loss && t.take_profit)
    .map((t) => {
      const risk = Math.abs(t.entry_price - (t.stop_loss ?? 0));
      const reward = Math.abs((t.take_profit ?? 0) - t.entry_price);
      return risk > 0 ? reward / risk : 0;
    });
  const avgRR = rrValues.length ? rrValues.reduce((a, b) => a + b, 0) / rrValues.length : 0;

  let peak = 0;
  let maxDrawdown = 0;
  let running = 0;
  for (const t of closed.sort((a, b) => new Date(a.closed_at!).getTime() - new Date(b.closed_at!).getTime())) {
    running += t.pnl ?? 0;
    if (running > peak) peak = running;
    const dd = peak - running;
    if (dd > maxDrawdown) maxDrawdown = dd;
  }

  let streak = 0;
  let streakType: "win" | "loss" | "none" = "none";
  const sorted = [...closed].sort((a, b) => new Date(b.closed_at!).getTime() - new Date(a.closed_at!).getTime());
  if (sorted.length) {
    const firstWin = (sorted[0].pnl ?? 0) > 0;
    streakType = firstWin ? "win" : "loss";
    for (const t of sorted) {
      const isWin = (t.pnl ?? 0) > 0;
      if ((firstWin && isWin) || (!firstWin && !isWin)) streak++;
      else break;
    }
  }

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekStart = new Date(todayStart);
  weekStart.setDate(weekStart.getDate() - 7);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const todayPnl = closed.filter((t) => t.closed_at && new Date(t.closed_at) >= todayStart).reduce((s, t) => s + (t.pnl ?? 0), 0);
  const weekPnl = closed.filter((t) => t.closed_at && new Date(t.closed_at) >= weekStart).reduce((s, t) => s + (t.pnl ?? 0), 0);
  const monthPnl = closed.filter((t) => t.closed_at && new Date(t.closed_at) >= monthStart).reduce((s, t) => s + (t.pnl ?? 0), 0);

  return {
    totalTrades: trades.length,
    openTrades: open.length,
    closedTrades: closed.length,
    winRate,
    totalPnl,
    avgPnl,
    avgRR,
    maxDrawdown,
    currentStreak: streak,
    streakType,
    todayPnl,
    weekPnl,
    monthPnl,
    wins: wins.length,
    losses: losses.length,
  };
}

export function groupBySymbol(trades: Trade[]) {
  const map = new Map<string, { pnl: number; count: number; wins: number }>();
  for (const t of trades.filter((t) => t.status === "closed")) {
    const cur = map.get(t.symbol) ?? { pnl: 0, count: 0, wins: 0 };
    cur.pnl += t.pnl ?? 0;
    cur.count++;
    if ((t.pnl ?? 0) > 0) cur.wins++;
    map.set(t.symbol, cur);
  }
  return Array.from(map.entries())
    .map(([symbol, data]) => ({ symbol, ...data, winRate: data.count ? (data.wins / data.count) * 100 : 0 }))
    .sort((a, b) => b.pnl - a.pnl);
}

export function groupByStrategy(trades: Trade[]) {
  const map = new Map<string, { pnl: number; count: number; wins: number }>();
  for (const t of trades.filter((t) => t.status === "closed" && t.strategy_tag)) {
    const tag = t.strategy_tag!;
    const cur = map.get(tag) ?? { pnl: 0, count: 0, wins: 0 };
    cur.pnl += t.pnl ?? 0;
    cur.count++;
    if ((t.pnl ?? 0) > 0) cur.wins++;
    map.set(tag, cur);
  }
  return Array.from(map.entries())
    .map(([strategy, data]) => ({ strategy, ...data, winRate: data.count ? (data.wins / data.count) * 100 : 0 }))
    .sort((a, b) => b.pnl - a.pnl);
}

export function buildEquityCurve(trades: Trade[]) {
  const closed = trades
    .filter((t) => t.status === "closed" && t.closed_at)
    .sort((a, b) => new Date(a.closed_at!).getTime() - new Date(b.closed_at!).getTime());

  let cumulative = 0;
  return closed.map((t) => {
    cumulative += t.pnl ?? 0;
    return {
      date: new Date(t.closed_at!).toLocaleDateString("tr-TR", { day: "2-digit", month: "short" }),
      pnl: t.pnl ?? 0,
      cumulative,
    };
  });
}

export function buildHeatmap(trades: Trade[]) {
  const map = new Map<string, number>();
  for (const t of trades.filter((t) => t.status === "closed" && t.closed_at)) {
    const key = new Date(t.closed_at!).toISOString().slice(0, 10);
    map.set(key, (map.get(key) ?? 0) + (t.pnl ?? 0));
  }
  return Array.from(map.entries()).map(([date, pnl]) => ({ date, pnl }));
}
