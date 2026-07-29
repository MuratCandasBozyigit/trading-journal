"use client";

import { useState } from "react";
import { Coffee, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DonateModal } from "@/components/donate-modal";

export function Footer() {
  const [donateOpen, setDonateOpen] = useState(false);

  return (
    <>
      <footer className="border-t border-border bg-card mt-auto">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <div className="text-center sm:text-left">
              <p className="font-semibold text-foreground">📊 Trading Journal</p>
              <p className="text-sm text-muted-foreground mt-1">
                Tradelerini kaydet, analiz et, geliş.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 sm:items-end">
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                Projeyi beğendin mi? <Heart className="h-3.5 w-3.5 text-destructive fill-destructive" />
              </p>
              <Button onClick={() => setDonateOpen(true)} className="gap-2">
                <Coffee className="h-4 w-4" />
                Bana Kahve Al ☕
              </Button>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Trading Journal · Tüm hakları saklıdır
          </div>
        </div>
      </footer>

      <DonateModal open={donateOpen} onClose={() => setDonateOpen(false)} />
    </>
  );
}
