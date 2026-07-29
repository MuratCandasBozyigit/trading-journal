"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useTheme, PRESET_THEMES, DEFAULT_THEME_COLORS } from "@/components/theme-provider";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/lib/types";
import { Save, Palette, User, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

export function SettingsClient({ profile }: { profile: Profile | null }) {
  const { themeId, setTheme, applyCustomTheme, customThemes, loadCustomThemes } = useTheme();
  const [displayName, setDisplayName] = useState(profile?.display_name ?? "");
  const [currency, setCurrency] = useState(profile?.currency ?? "TRY");
  const [timezone, setTimezone] = useState(profile?.timezone ?? "Europe/Istanbul");
  const [customThemeName, setCustomThemeName] = useState("");
  const [customColors, setCustomColors] = useState(DEFAULT_THEME_COLORS);
  const [saved, setSaved] = useState(false);
  const [dataSharing, setDataSharing] = useState(profile?.data_sharing_enabled ?? true);

  useEffect(() => { loadCustomThemes(); }, [loadCustomThemes]);

  async function saveProfile() {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from("profiles").update({
      display_name: displayName,
      currency,
      timezone,
      data_sharing_enabled: dataSharing,
    }).eq("id", user.id);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  async function saveCustomTheme() {
    if (!customThemeName.trim()) return;
    await applyCustomTheme(customColors, customThemeName);
    setCustomThemeName("");
    loadCustomThemes();
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><User className="h-5 w-5" /> Profil</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Görünen Ad</label>
            <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Para Birimi</label>
              <Select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                <option value="TRY">TRY ₺</option>
                <option value="USD">USD $</option>
                <option value="EUR">EUR €</option>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Saat Dilimi</label>
              <Select value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                <option value="Europe/Istanbul">İstanbul (UTC+3)</option>
                <option value="UTC">UTC</option>
                <option value="America/New_York">New York</option>
                <option value="Europe/London">Londra</option>
              </Select>
            </div>
          </div>
          <Button onClick={saveProfile} className="gap-2">
            <Save className="h-4 w-4" />
            {saved ? "Kaydedildi ✓" : "Kaydet"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Palette className="h-5 w-5" /> Tema</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PRESET_THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={cn(
                  "rounded-xl border p-3 text-center transition-all min-h-[44px]",
                  themeId === t.id ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                )}
              >
                <div className="text-2xl mb-1">{t.emoji}</div>
                <div className="text-xs font-medium">{t.name}</div>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-border">
            <h4 className="font-medium mb-3">Özel Tema Oluştur</h4>
            <div className="grid grid-cols-2 gap-3 mb-3">
              {Object.entries(customColors).map(([key, value]) => (
                <div key={key}>
                  <label className="text-xs text-muted-foreground capitalize">{key}</label>
                  <div className="flex gap-2 items-center mt-1">
                    <input
                      type="color"
                      value={value}
                      onChange={(e) => setCustomColors((prev) => ({ ...prev, [key]: e.target.value }))}
                      className="h-9 w-12 rounded cursor-pointer border-0"
                    />
                    <Input
                      value={value}
                      onChange={(e) => setCustomColors((prev) => ({ ...prev, [key]: e.target.value }))}
                      className="text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Tema adı..."
                value={customThemeName}
                onChange={(e) => setCustomThemeName(e.target.value)}
                className="flex-1"
              />
              <Button onClick={saveCustomTheme} disabled={!customThemeName.trim()}>Kaydet</Button>
            </div>
          </div>

          {customThemes.length > 0 && (
            <div className="pt-2">
              <h4 className="text-sm font-medium mb-2">Kayıtlı Temalarım</h4>
              <div className="flex flex-wrap gap-2">
                {customThemes.map((t) => (
                  <Button
                    key={t.id}
                    variant="outline"
                    size="sm"
                    onClick={() => applyCustomTheme(t.colors as Record<string, string>)}
                  >
                    {t.name}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" /> Veri & Gizlilik</CardTitle>
        </CardHeader>
        <CardContent>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={dataSharing}
              onChange={(e) => setDataSharing(e.target.checked)}
              className="mt-1 h-5 w-5 accent-primary"
            />
            <div>
              <p className="text-sm font-medium">Anonim veri paylaşımı</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Trade verilerin (sembol, yön, sonuç) kişisel bilgilerin hariç AI eğitimi için kullanılabilir.
              </p>
            </div>
          </label>
          <Button onClick={saveProfile} className="mt-4" variant="outline" size="sm">
            Gizlilik Ayarlarını Kaydet
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
