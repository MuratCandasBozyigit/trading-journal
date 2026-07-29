# Trading Journal — Uygulama Planı

## Genel Mimari

```
┌─────────────────────────────────────────────────────────┐
│                    Kullanıcı (Tarayıcı)                  │
│         Telefon · Tablet · Desktop · 4K · Projeksiyon   │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│              Next.js App (Frontend + API Routes)         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐ │
│  │  Auth    │ │ Journal  │ │  Tema    │ │  PayTR    │ │
│  │  Guard   │ │  CRUD    │ │  Engine  │ │  Donate   │ │
│  └──────────┘ └──────────┘ └──────────┘ └───────────┘ │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                    Supabase                              │
│  Auth (Google/Apple/GitHub) · Postgres · RLS · Storage  │
└─────────────────────────────────────────────────────────┘
```

---

## Faz 1 — Temel Altyapı (Hafta 1)

### 1.1 Proje iskeleti
- Next.js 15 App Router + TypeScript
- Tailwind CSS + shadcn/ui bileşenleri
- ESLint + Prettier
- Responsive breakpoint sistemi (320px → 4K)

### 1.2 Supabase kurulumu
- Proje oluştur
- Tablolar: `profiles`, `trades`, `user_themes`, `consent_logs`, `donations`
- Row Level Security (RLS) — her kullanıcı sadece kendi verisini görür
- OAuth provider'lar: Google, Apple, GitHub

### 1.3 Auth akışı
```
Landing → Login → OAuth (Google/Apple/GitHub)
       → İlk giriş: Onay kutusu modal
          "Tüm tradeleriniz kayıt ediliyor"
          [ ] Okudum, kabul ediyorum → Devam
       → Dashboard (login olmadan hiçbir veri görünmez)
```

---

## Faz 2 — UI & Tema Sistemi (Hafta 2)

### 2.1 Layout
- **Header**: Logo, nav, tema toggle, profil, "☕ Bana Kahve Al" butonu
- **Footer**: Bağış kutusu, linkler, sosyal
- **Auth guard**: Middleware — `/dashboard`, `/trades`, `/settings` korumalı

### 2.2 Tema motoru
- Hazır temalar: Dark, Light, Midnight, Ocean, Forest, Sunset, AMOLED
- Kullanıcı özel tema: Ayarlar → Renk seçici → Kaydet
- CSS custom properties (`--primary`, `--background`, vb.)
- Tema DB'de `user_themes` tablosunda saklanır
- localStorage fallback (hızlı yükleme)

### 2.3 Responsive
- Mobile-first CSS
- iPhone SE (320px) → iPhone 6s (375px) → Tablet → Desktop → 4K
- Fluid typography (`clamp()`)
- Touch-friendly butonlar (min 44px)

---

## Faz 3 — Trading Journal Çekirdeği (Hafta 3–4)

### 3.1 Trade girişi
- Manuel form: sembol, yön, giriş/çıkış, lot, SL/TP, not
- Hızlı giriş modu (mobil için)
- Etiketler / strateji kategorileri

### 3.2 Trade listesi & detay
- Filtreleme: tarih, sembol, kâr/zarar, strateji
- Sıralama, arama
- Detay sayfası + düzenleme

### 3.3 Dashboard
- Günlük/haftalık/aylık P&L
- Win rate, avg R:R, max drawdown
- Basit grafikler (Recharts)

---

## Faz 4 — PayTR Bağış (Hafta 4)

### 4.1 Akış
```
Header/Footer "☕ Bana Kahve Al" → Modal açılır
  → Hazır tutarlar: 20 · 50 · 100 · 200 · 500 · 1000 TL
  → Özel tutar input
  → PayTR iframe/token → Ödeme
  → Callback → donations tablosuna kayıt (kart bilgisi YOK)
```

### 4.2 Güvenlik
- PayTR token sunucu tarafında üretilir (API route)
- Kart bilgileri hiçbir zaman bizim DB'mize girmez
- Sadece: tutar, durum, transaction_id, user_id (opsiyonel)

---

## Faz 5 — Veri Toplama & AI Hazırlık (Hafta 5)

### 5.1 Anonim veri pipeline
- Trade verileri: sembol, yön, sonuç, strateji etiketi, zaman
- **ToplanMAYAN**: isim, email, kart, IP (veya hash'lenmiş)
- `consent_logs` tablosunda onay zaman damgası
- Export endpoint (admin only, ileride)

### 5.2 AI entegrasyonu (ileride)
- Trade pattern analizi
- Kişisel performans önerileri
- Risk uyarıları

---

## Faz 6 — Polish & Deploy (Hafta 6)

- SEO meta tags (landing only)
- Loading skeletons
- Error boundaries
- PWA (opsiyonel — mobil ana ekrana ekle)
- Vercel deploy
- Domain bağlama

---

## Veritabanı Şeması (Taslak)

```sql
-- profiles (Supabase auth.users ile 1:1)
profiles: id, display_name, avatar_url, consent_given_at, created_at

-- trades
trades: id, user_id, symbol, direction, entry_price, exit_price,
        quantity, pnl, pnl_percent, stop_loss, take_profit,
        strategy_tag, notes, opened_at, closed_at, created_at

-- user_themes
user_themes: id, user_id, name, colors (jsonb), is_active, created_at

-- consent_logs
consent_logs: id, user_id, consent_text_version, accepted_at, ip_hash

-- donations (PayTR callback)
donations: id, user_id (nullable), amount, currency, status,
           paytr_transaction_id, created_at
```

---

## Güvenlik Kuralları

1. Login olmadan hiçbir trade/istatistik görünmez
2. RLS her tabloda aktif
3. Kart bilgileri DB'ye asla yazılmaz
4. `service_role` key sadece sunucu tarafında
5. Onay kutusu zorunlu — onaysız dashboard'a geçilemez
6. OAuth callback'lerde CSRF koruması

---

## Senin Yapacakların (Manuel)

- [ ] Supabase projesi oluştur
- [ ] Google OAuth credentials (Google Cloud Console)
- [ ] Apple Sign In credentials (Apple Developer)
- [ ] GitHub OAuth App (GitHub Settings)
- [ ] PayTR merchant hesabı + API bilgileri
- [ ] `.env.local` dosyasını doldur
- [ ] FEATURES.md'den istediğin özellikleri seç

---

## Sonraki Adım

FEATURES.md dosyasındaki listeyi incele, hangi özellikleri istediğini söyle.
Seçimlerine göre Faz 1'den kodlamaya başlarız.
