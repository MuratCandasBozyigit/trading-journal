"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { PRESET_THEMES, DEFAULT_THEME_COLORS, type ThemeId } from "@/lib/constants";
import { createClient } from "@/lib/supabase/client";
import type { UserTheme } from "@/lib/types";

type ThemeContextType = {
  themeId: ThemeId;
  customColors: Record<string, string> | null;
  customThemes: UserTheme[];
  setTheme: (id: ThemeId) => void;
  applyCustomTheme: (colors: Record<string, string>, name?: string) => Promise<void>;
  loadCustomThemes: () => Promise<void>;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

function applyThemeToDOM(themeId: ThemeId, customColors?: Record<string, string> | null) {
  const html = document.documentElement;
  if (themeId === "custom" && customColors) {
    html.removeAttribute("data-theme");
    Object.entries(customColors).forEach(([key, value]) => {
      html.style.setProperty(`--${key}`, value);
    });
  } else {
    html.style.removeProperty("--background");
    html.style.removeProperty("--foreground");
    html.style.removeProperty("--primary");
    html.style.removeProperty("--accent");
    html.style.removeProperty("--card");
    html.style.removeProperty("--border");
    html.setAttribute("data-theme", themeId === "custom" ? "dark" : themeId);
  }
  localStorage.setItem("tj-theme", themeId);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>("dark");
  const [customColors, setCustomColors] = useState<Record<string, string> | null>(null);
  const [customThemes, setCustomThemes] = useState<UserTheme[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("tj-theme") as ThemeId | null;
    const savedColors = localStorage.getItem("tj-custom-colors");
    if (saved) {
      setThemeId(saved);
      if (saved === "custom" && savedColors) {
        const colors = JSON.parse(savedColors);
        setCustomColors(colors);
        applyThemeToDOM("custom", colors);
      } else {
        applyThemeToDOM(saved);
      }
    }
  }, []);

  const setTheme = useCallback((id: ThemeId) => {
    setThemeId(id);
    setCustomColors(null);
    applyThemeToDOM(id);
  }, []);

  const applyCustomTheme = useCallback(async (colors: Record<string, string>, name?: string) => {
    setThemeId("custom");
    setCustomColors(colors);
    applyThemeToDOM("custom", colors);
    localStorage.setItem("tj-custom-colors", JSON.stringify(colors));

    if (name) {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("user_themes").insert({
          user_id: user.id,
          name,
          colors,
          is_active: true,
        });
      }
    }
  }, []);

  const loadCustomThemes = useCallback(async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase
      .from("user_themes")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    if (data) setCustomThemes(data as UserTheme[]);
  }, []);

  return (
    <ThemeContext.Provider value={{ themeId, customColors, customThemes, setTheme, applyCustomTheme, loadCustomThemes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

export { PRESET_THEMES, DEFAULT_THEME_COLORS };
