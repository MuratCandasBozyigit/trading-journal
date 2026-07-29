"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, cn } from "@/lib/utils";
import type { Trade } from "@/lib/types";
import { groupBySymbol, groupByStrategy, buildHeatmap } from "@/lib/analytics";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

export function AnalyticsClient({ trades }: { trades: Trade[] }) {
  const bySymbol = groupBySymbol(trades);
  const byStrategy = groupByStrategy(trades);
  const heatmap = buildHeatmap(trades);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle>Sembol Bazlı Performans</CardTitle></CardHeader>
        <CardContent>
          {bySymbol.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bySymbol.slice(0, 10)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis type="number" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                <YAxis type="category" dataKey="symbol" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} width={70} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                <Bar dataKey="pnl" radius={[0, 4, 4, 0]}>
                  {bySymbol.slice(0, 10).map((entry, i) => (
                    <Cell key={i} fill={entry.pnl >= 0 ? "var(--success)" : "var(--destructive)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted-foreground text-center py-8">Veri yok</p>
          )}
        </CardContent>
      </Card>

      {byStrategy.length > 0 && (
        <Card>
          <CardHeader><CardTitle>Strateji Bazlı Performans</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {byStrategy.map((s) => (
                <div key={s.strategy} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <span className="font-medium">{s.strategy}</span>
                    <span className="text-xs text-muted-foreground ml-2">{s.count} trade · WR {s.winRate.toFixed(0)}%</span>
                  </div>
                  <span className={cn("font-bold", s.pnl >= 0 ? "text-success" : "text-destructive")}>
                    {formatCurrency(s.pnl)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {heatmap.length > 0 && (
        <Card>
          <CardHeader><CardTitle>Günlük P&L</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={heatmap.slice(-30)}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="date" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} tickFormatter={(v) => v.slice(5)} />
                <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                <Bar dataKey="pnl" radius={[2, 2, 0, 0]}>
                  {heatmap.slice(-30).map((entry, i) => (
                    <Cell key={i} fill={entry.pnl >= 0 ? "var(--success)" : "var(--destructive)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
