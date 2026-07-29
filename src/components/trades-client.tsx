"use client";

import { useState } from "react";
import { Plus, Search, Trash2, Edit, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TradeForm } from "@/components/trade-form";
import { formatCurrency, formatDate, formatPercent, cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import type { Trade } from "@/lib/types";

export function TradesClient({ initialTrades }: { initialTrades: Trade[] }) {
  const [trades, setTrades] = useState(initialTrades);
  const [showForm, setShowForm] = useState(false);
  const [editTrade, setEditTrade] = useState<Trade | undefined>();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "open" | "closed">("all");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = trades.filter((t) => {
    const matchSearch = t.symbol.toLowerCase().includes(search.toLowerCase()) ||
      (t.strategy_tag?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchFilter = filter === "all" || t.status === filter;
    return matchSearch && matchFilter;
  });

  async function refreshTrades() {
    const supabase = createClient();
    const { data } = await supabase
      .from("trades")
      .select("*")
      .is("deleted_at", null)
      .order("opened_at", { ascending: false });
    if (data) setTrades(data as Trade[]);
  }

  async function handleSoftDelete(id: string) {
    const supabase = createClient();
    await supabase.from("trades").update({
      deleted_at: new Date().toISOString(),
      deleted_by_user: true,
    }).eq("id", id);
    setTrades((prev) => prev.filter((t) => t.id !== id));
    setDeleteConfirm(null);
  }

  function handleFormSuccess() {
    setShowForm(false);
    setEditTrade(undefined);
    refreshTrades();
  }

  if (showForm || editTrade) {
    return (
      <TradeForm
        trade={editTrade}
        onSuccess={handleFormSuccess}
        onCancel={() => { setShowForm(false); setEditTrade(undefined); }}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Sembol veya strateji ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {(["all", "open", "closed"] as const).map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "Tümü" : f === "open" ? "Açık" : "Kapalı"}
            </Button>
          ))}
          <Button onClick={() => setShowForm(true)} className="gap-1.5">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Yeni Trade</span>
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Henüz trade yok. İlk trade&apos;ini ekle!</p>
            <Button className="mt-4" onClick={() => setShowForm(true)}>
              <Plus className="h-4 w-4 mr-2" /> Yeni Trade Ekle
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {filtered.map((trade) => (
            <Card key={trade.id} className="hover:border-primary/30 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={cn(
                      "mt-0.5 rounded-lg p-2",
                      trade.direction === "long" ? "bg-success/10" : "bg-destructive/10"
                    )}>
                      {trade.direction === "long"
                        ? <TrendingUp className="h-4 w-4 text-success" />
                        : <TrendingDown className="h-4 w-4 text-destructive" />}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-base">{trade.symbol}</span>
                        <Badge variant={trade.direction === "long" ? "success" : "destructive"}>
                          {trade.direction.toUpperCase()}
                        </Badge>
                        <Badge variant="outline">{trade.status === "open" ? "Açık" : "Kapalı"}</Badge>
                        {trade.strategy_tag && <Badge variant="outline">{trade.strategy_tag}</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {formatDate(trade.opened_at)} · {trade.market_type} · {trade.account_type}
                      </p>
                      {trade.notes && (
                        <p className="text-sm text-muted-foreground mt-1 truncate">{trade.notes}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    {trade.pnl !== null && (
                      <span className={cn(
                        "font-bold text-base",
                        trade.pnl >= 0 ? "text-success" : "text-destructive"
                      )}>
                        {formatCurrency(trade.pnl)}
                        {trade.pnl_percent !== null && (
                          <span className="text-sm ml-1">{formatPercent(trade.pnl_percent)}</span>
                        )}
                      </span>
                    )}
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => setEditTrade(trade)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeleteConfirm(trade.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {deleteConfirm === trade.id && (
                  <div className="mt-3 pt-3 border-t border-border flex items-center justify-between gap-3">
                    <p className="text-sm text-muted-foreground">Bu trade silinsin mi?</p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="destructive" onClick={() => handleSoftDelete(trade.id)}>
                        Sil
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setDeleteConfirm(null)}>
                        İptal
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
