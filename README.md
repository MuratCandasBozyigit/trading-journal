# Trading Journal

Kişisel trading journal uygulaması — OAuth giriş, PayTR bağış, özelleştirilebilir temalar, AI eğitimi için anonim trade verisi toplama.

## Özellikler

- **Auth:** Google, Apple, GitHub OAuth (Supabase)
- **Onay kutusu:** İlk girişte "Tüm tradeleriniz kayıt ediliyor" consent modal
- **Trade yönetimi:** Ekle, düzenle, soft-delete (kullanıcıdan silinir, DB'de kalır)
- **Dashboard:** P&L, win rate, equity curve, streak, drawdown
- **Analitik:** Sembol/strateji bazlı performans, günlük heatmap
- **Temalar:** 7 hazır tema + kullanıcı özel tema oluşturma/kaydetme
- **PayTR bağış:** Header/footer'da "Bana Kahve Al" — 20/50/100/200/500/1000 TL + özel tutar
- **Responsive:** 320px (iPhone SE) → 4K/projeksiyon
- **Güvenlik:** RLS, login guard, kart bilgisi saklanmaz

## Stack

Next.js 15 · TypeScript · Tailwind CSS · Supabase · PayTR · Recharts

## Kurulum

```bash
# 1. Repoyu klonla
git clone https://github.com/MuratCandasBozyigit/trading-journal.git
cd trading-journal

# 2. Bağımlılıkları yükle
npm install

# 3. Env dosyasını oluştur
cp .env.example .env.local
# .env.local dosyasını doldur

# 4. Supabase migration'ı çalıştır
# Supabase Dashboard > SQL Editor > supabase/migrations/001_initial_schema.sql

# 5. OAuth provider'ları aktif et (Supabase Dashboard > Auth > Providers)
# Google, Apple, GitHub — Redirect: http://localhost:3000/auth/callback

# 6. Çalıştır
npm run dev
```

## Soft Delete

Kullanıcı trade sildiğinde `deleted_at` timestamp set edilir. Trade kullanıcı arayüzünden kaybolur ama veritabanında kalır (AI eğitimi için).

## Dokümantasyon

- [FEATURES.md](./FEATURES.md) — Tüm özellik listesi
- [PLAN.md](./PLAN.md) — Uygulama planı

## Lisans

MIT
