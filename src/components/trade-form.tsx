"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MARKET_TYPES, EMOTIONS, SETUP_TYPES, TIMEFRAMES } from "@/lib/constants";
import { calculatePnl } from "@/lib/utils";
import type { Trade, TradeFormData } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";

type Props = {
  trade?: Trade;
  onSuccess: () => void;
  onCancel: () => void;
};

export function TradeForm({ trade, onSuccess, onCancel }: Props) {
  const isEdit = !!trade;
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<TradeFormData>({
    symbol: trade?.symbol ?? "",
    direction: trade?.direction ?? "long",
    market_type: trade?.market_type ?? "forex",
    account_type: trade?.account_type ?? "real",
    entry_price: trade?.entry_price ?? 0,
    exit_price: trade?.exit_price ?? undefined,
    quantity: trade?.quantity ?? 1,
    leverage: trade?.leverage ?? 1,
    stop_loss: trade?.stop_loss ?? undefined,
    take_profit: trade?.take_profit ?? undefined,
    commission: trade?.commission ?? 0,
    swap: trade?.swap ?? 0,
    timeframe: trade?.timeframe ?? "",
    strategy_tag: trade?.strategy_tag ?? "",
    setup_type: trade?.setup_type ?? "",
    emotion: trade?.emotion ?? "",
    notes: trade?.notes ?? "",
    status: trade?.status ?? "open",
    opened_at: trade?.opened_at?.slice(0, 16) ?? new Date().toISOString().slice(0, 16),
    closed_at: trade?.closed_at?.slice(0, 16) ?? undefined,
  });

  function update(field: keyof TradeFormData, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    let pnl: number | null = null;
    let pnlPercent: number | null = null;
    const status = form.exit_price ? "closed" : form.status;

    if (form.exit_price && form.entry_price) {
      const calc = calculatePnl(
        form.direction,
        form.entry_price,
        form.exit_price,
        form.quantity,
        form.commission,
        form.swap
      );
      pnl = calc.pnl;
      pnlPercent = calc.pnlPercent;
    }

    const payload = {
      symbol: form.symbol.toUpperCase(),
      direction: form.direction,
      market_type: form.market_type,
      account_type: form.account_type,
      entry_price: form.entry_price,
      exit_price: form.exit_price ?? null,
      quantity: form.quantity,
      leverage: form.leverage,
      stop_loss: form.stop_loss ?? null,
      take_profit: form.take_profit ?? null,
      commission: form.commission,
      swap: form.swap,
      pnl,
      pnl_percent: pnlPercent,
      timeframe: form.timeframe || null,
      strategy_tag: form.strategy_tag || null,
      setup_type: form.setup_type || null,
      emotion: form.emotion || null,
      notes: form.notes || null,
      status,
      opened_at: new Date(form.opened_at).toISOString(),
      closed_at: form.closed_at ? new Date(form.closed_at).toISOString() : (status === "closed" ? new Date().toISOString() : null),
    };

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    if (isEdit) {
      await supabase.from("trades").update(payload).eq("id", trade!.id);
    } else {
      await supabase.from("trades").insert({ ...payload, user_id: user.id });
    }

    setLoading(false);
    onSuccess();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEdit ? "Trade Düzenle" : "Yeni Trade"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Sembol *</label>
              <Input
                required
                placeholder="EURUSD, BTCUSD..."
                value={form.symbol}
                onChange={(e) => update("symbol", e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Yön *</label>
              <Select value={form.direction} onChange={(e) => update("direction", e.target.value)}>
                <option value="long">Long 📈</option>
                <option value="short">Short 📉</option>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Piyasa</label>
              <Select value={form.market_type} onChange={(e) => update("market_type", e.target.value)}>
                {MARKET_TYPES.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Hesap</label>
              <Select value={form.account_type} onChange={(e) => update("account_type", e.target.value)}>
                <option value="real">Real</option>
                <option value="demo">Demo</option>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Giriş Fiyatı *</label>
              <Input type="number" step="any" required value={form.entry_price || ""} onChange={(e) => update("entry_price", parseFloat(e.target.value))} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Çıkış Fiyatı</label>
              <Input type="number" step="any" value={form.exit_price ?? ""} onChange={(e) => update("exit_price", e.target.value ? parseFloat(e.target.value) : undefined as unknown as number)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Lot / Miktar *</label>
              <Input type="number" step="any" required value={form.quantity || ""} onChange={(e) => update("quantity", parseFloat(e.target.value))} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Kaldıraç</label>
              <Input type="number" value={form.leverage || ""} onChange={(e) => update("leverage", parseInt(e.target.value))} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Stop Loss</label>
              <Input type="number" step="any" value={form.stop_loss ?? ""} onChange={(e) => update("stop_loss", e.target.value ? parseFloat(e.target.value) : undefined as unknown as number)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Take Profit</label>
              <Input type="number" step="any" value={form.take_profit ?? ""} onChange={(e) => update("take_profit", e.target.value ? parseFloat(e.target.value) : undefined as unknown as number)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Komisyon</label>
              <Input type="number" step="any" value={form.commission || ""} onChange={(e) => update("commission", parseFloat(e.target.value) || 0)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Swap</label>
              <Input type="number" step="any" value={form.swap || ""} onChange={(e) => update("swap", parseFloat(e.target.value) || 0)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Timeframe</label>
              <Select value={form.timeframe ?? ""} onChange={(e) => update("timeframe", e.target.value)}>
                <option value="">Seç...</option>
                {TIMEFRAMES.map((t) => <option key={t} value={t}>{t}</option>)}
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Strateji Etiketi</label>
              <Input placeholder="Scalp, Swing..." value={form.strategy_tag ?? ""} onChange={(e) => update("strategy_tag", e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Setup Tipi</label>
              <Select value={form.setup_type ?? ""} onChange={(e) => update("setup_type", e.target.value)}>
                <option value="">Seç...</option>
                {SETUP_TYPES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Duygu Durumu</label>
              <Select value={form.emotion ?? ""} onChange={(e) => update("emotion", e.target.value)}>
                <option value="">Seç...</option>
                {EMOTIONS.map((em) => <option key={em.value} value={em.value}>{em.emoji} {em.label}</option>)}
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Açılış Tarihi *</label>
              <Input type="datetime-local" required value={form.opened_at} onChange={(e) => update("opened_at", e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Kapanış Tarihi</label>
              <Input type="datetime-local" value={form.closed_at ?? ""} onChange={(e) => update("closed_at", e.target.value)} />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Notlar</label>
            <textarea
              className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="Trade hakkında notlar..."
              value={form.notes ?? ""}
              onChange={(e) => update("notes", e.target.value)}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? "Kaydediliyor..." : isEdit ? "Güncelle" : "Kaydet"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>İptal</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
