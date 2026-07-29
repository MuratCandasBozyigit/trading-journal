"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CONSENT_TEXT, CONSENT_VERSION } from "@/lib/constants";
import { createClient } from "@/lib/supabase/client";

export function ConsentModal({ onAccepted }: { onAccepted: () => void }) {
  const [checked, setChecked] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleAccept() {
    if (!checked) return;
    setLoading(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const now = new Date().toISOString();
    await supabase.from("profiles").update({
      consent_given_at: now,
      consent_version: CONSENT_VERSION,
      data_sharing_enabled: true,
    }).eq("id", user.id);

    await supabase.from("consent_logs").insert({
      user_id: user.id,
      consent_text_version: CONSENT_VERSION,
      accepted_at: now,
    });

    setLoading(false);
    onAccepted();
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative w-full max-w-lg rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-2xl">
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">📋</div>
          <h2 className="text-2xl font-bold">Önemli Bilgilendirme</h2>
        </div>

        <div className="rounded-xl bg-secondary/50 border border-border p-4 mb-6">
          <p className="text-sm leading-relaxed text-secondary-foreground">
            {CONSENT_TEXT}
          </p>
        </div>

        <label className="flex items-start gap-3 cursor-pointer mb-6">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="mt-1 h-5 w-5 rounded border-border accent-primary cursor-pointer"
          />
          <span className="text-sm text-foreground">
            Okudum, anladım ve kabul ediyorum.
          </span>
        </label>

        <Button
          className="w-full"
          size="lg"
          disabled={!checked || loading}
          onClick={handleAccept}
        >
          {loading ? "Kaydediliyor..." : "Devam Et"}
        </Button>
      </div>
    </div>
  );
}
