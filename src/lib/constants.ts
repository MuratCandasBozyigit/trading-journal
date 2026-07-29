export const PRESET_THEMES = [
  { id: "dark", name: "Dark", emoji: "🌙" },
  { id: "light", name: "Light", emoji: "☀️" },
  { id: "midnight", name: "Midnight", emoji: "🌌" },
  { id: "ocean", name: "Ocean", emoji: "🌊" },
  { id: "forest", name: "Forest", emoji: "🌲" },
  { id: "sunset", name: "Sunset", emoji: "🌅" },
  { id: "amoled", name: "AMOLED", emoji: "⬛" },
] as const;

export type ThemeId = (typeof PRESET_THEMES)[number]["id"] | "custom";

export const DEFAULT_THEME_COLORS = {
  background: "#0a0a0f",
  foreground: "#f0f0f5",
  primary: "#6366f1",
  accent: "#818cf8",
  card: "#12121a",
  border: "#2a2a3a",
};

export const DONATION_AMOUNTS = [20, 50, 100, 200, 500, 1000] as const;

export const MARKET_TYPES = [
  { value: "forex", label: "Forex" },
  { value: "crypto", label: "Kripto" },
  { value: "stock", label: "Hisse" },
  { value: "futures", label: "Vadeli" },
  { value: "other", label: "Diğer" },
] as const;

export const EMOTIONS = [
  { value: "disciplined", label: "Disiplinli", emoji: "🎯" },
  { value: "fomo", label: "FOMO", emoji: "😰" },
  { value: "fear", label: "Korku", emoji: "😨" },
  { value: "greed", label: "Açgözlülük", emoji: "🤑" },
  { value: "confident", label: "Özgüvenli", emoji: "💪" },
  { value: "revenge", label: "İntikam", emoji: "😤" },
  { value: "calm", label: "Sakin", emoji: "😌" },
  { value: "excited", label: "Heyecanlı", emoji: "🔥" },
] as const;

export const SETUP_TYPES = [
  { value: "breakout", label: "Breakout" },
  { value: "reversal", label: "Reversal" },
  { value: "trend", label: "Trend Following" },
  { value: "scalp", label: "Scalp" },
  { value: "swing", label: "Swing" },
  { value: "range", label: "Range" },
  { value: "news", label: "Haber" },
  { value: "other", label: "Diğer" },
] as const;

export const TIMEFRAMES = ["1m", "5m", "15m", "30m", "1H", "4H", "D", "W"] as const;

export const CONSENT_TEXT =
  "Tüm tradeleriniz kayıt ediliyor. Trade verileriniz (sembol, yön, sonuç, strateji) kişisel bilgileriniz hariç anonim olarak toplanacak ve yapay zeka eğitimi için kullanılabilecektir. Kart bilgileriniz asla saklanmaz.";

export const CONSENT_VERSION = "1.0";
