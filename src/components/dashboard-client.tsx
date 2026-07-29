"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, cn } from "@/lib/utils";
import type { Trade } from "@/lib/types";
import { computeStats, buildEquityCurve } from "@/lib/analytics";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, Target, Activity, Flame, Calendar } from "lucide-react";

export function DashboardClient({ trades }: { trades: Trade[] }) {
  const stats = computeStats(trades);
  const equity = buildEquityCurve(trades);

  const statCards = [
    { label: "Bugün P&L", value: formatCurrency(stats.todayPnl), icon: Calendar, color: stats.todayPnl >= 0 ? "text-success" : "text-destructive" },
    { label: "Haftalık P&L", value: formatCurrency(stats.weekPnl), icon: TrendingUp, color: stats.weekPnl >= 0 ? "text-success" : "text-destructive" },
    { label: "Aylık P&L", value: formatCurrency(stats.monthPnl), icon: TrendingDown, color: stats.monthPnl >= 0 ? "text-success" : "text-destructive" },
    { label: "Toplam P&L", value: formatCurrency(stats.totalPnl), icon: Activity, color: stats.totalPnl >= 0 ? "text-success" : "text-destructive" },
    { label: "Win Rate", value: `${stats.winRate.toFixed(1)}%`, icon: Target, color: "text-primary" },
    { label: "Ort. R:R", value: stats.avgRR.toFixed(2), icon: Target, color: "text-accent" },
    { label: "Max Drawdown", value: formatCurrency(stats.maxDrawdown), icon: TrendingDown, color: "text-destructive" },
    { label: "Seri", value: stats.currentStreak > 0 ? `${stats.currentStreak} ${stats.streakType === "win" ? "Kazanma" : "Kaybetme"}` : "-", icon: Flame, color: stats.streakType === "win" ? "text-success" : "text-destructive" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <Card key={label}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Icon className={cn("h-4 w-4", color)} />
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
              <p className={cn("text-lg sm:text-xl font-bold", color)}>{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Equity Curve</CardTitle>
          </CardHeader>
          <CardContent>
            {equity.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={equity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                  <Tooltip
                    contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }}
                    labelStyle={{ color: "var(--foreground)" }}
                  />
                  <Line type="monotone" dataKey="cumulative" stroke="var(--primary)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-center py-8">Henüz kapalı trade yok</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Trade Özeti</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { label: "Toplam Trade", value: stats.totalTrades },
                { label: "Açık Pozisyon", value: stats.openTrades },
                { label: "Kapalı Trade", value: stats.closedTrades },
                { label: "Kazanan", value: stats.wins, color: "text-success" },
                { label: "Kaybeden", value: stats.losses, color: "text-destructive" },
                { label: "Ort. P&L", value: formatCurrency(stats.avgPnl) },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex justify-between items-center py-1.5 border-b border-border last:border-0">
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <span className={cn("font-semibold", color)}>{value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
