"use client";

import { useState } from "react";
import { X, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DONATION_AMOUNTS } from "@/lib/constants";
import { cn, formatCurrency } from "@/lib/utils";

export function DonateModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [custom, setCustom] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const amount = selected ?? (custom ? parseFloat(custom) : 0);

  async function handleDonate() {
    if (!amount || amount < 1) {
      setError("Geçerli bir tutar girin");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/paytr/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      const data = await res.json();
      if (data.token) {
        window.location.href = `https://www.paytr.com/odeme/guvenli/${data.token}`;
      } else {
        setError(data.error ?? "Ödeme başlatılamadı. PayTR ayarlarını kontrol edin.");
      }
    } catch {
      setError("Bağlantı hatası. Tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-t-2xl sm:rounded-2xl bg-card border border-border p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1 text-muted-foreground hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center mb-6">
          <div className="text-4xl mb-2">☕</div>
          <h2 className="text-xl font-bold">Bana Kahve Al</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Desteğin için teşekkürler! Projenin devam etmesine katkı sağla.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {DONATION_AMOUNTS.map((amt) => (
            <button
              key={amt}
              onClick={() => { setSelected(amt); setCustom(""); }}
              className={cn(
                "rounded-xl border py-3 text-sm font-semibold transition-all min-h-[44px]",
                selected === amt
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-primary/50"
              )}
            >
              {formatCurrency(amt)}
            </button>
          ))}
        </div>

        <div className="mb-4">
          <label className="text-sm text-muted-foreground mb-1.5 block">Özel tutar (TL)</label>
          <Input
            type="number"
            placeholder="İstediğin tutarı yaz..."
            value={custom}
            onChange={(e) => { setCustom(e.target.value); setSelected(null); }}
            min={1}
          />
        </div>

        {error && <p className="text-sm text-destructive mb-3">{error}</p>}

        <Button
          className="w-full gap-2"
          size="lg"
          onClick={handleDonate}
          disabled={loading || !amount}
        >
          <Coffee className="h-4 w-4" />
          {loading ? "Yönlendiriliyor..." : amount ? `${formatCurrency(amount)} Bağış Yap` : "Tutar Seç"}
        </Button>

        <p className="text-xs text-muted-foreground text-center mt-3">
          Güvenli ödeme PayTR ile · Kart bilgileriniz saklanmaz
        </p>
      </div>
    </div>
  );
}
