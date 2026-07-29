# Trading Journal

Kişisel trading journal uygulaması — OAuth giriş, PayTR bağış, özelleştirilebilir temalar, AI eğitimi için anonim trade verisi toplama.

## Durum

🚧 **Planlama / Taslak aşaması** — Özellik listesinden seçim yapılacak, ardından geliştirme başlayacak.

## Stack (Planlanan)

| Katman | Teknoloji |
|--------|-----------|
| Frontend | Next.js 15 + React + TypeScript |
| Stil | Tailwind CSS + CSS Variables (tema sistemi) |
| Auth | Supabase Auth (Google, Apple, GitHub) |
| Veritabanı | Supabase Postgres + RLS |
| Ödeme | PayTR (bağış / kahve al) |
| Deploy | Vercel |

## Kurulum

```bash
cp .env.example .env.local
# .env.local dosyasını doldur
npm install
npm run dev
```

## Dokümantasyon

- [FEATURES.md](./FEATURES.md) — Tüm özellik listesi (seçim için)
- [PLAN.md](./PLAN.md) — Neyi nasıl yapacağız

## Lisans

MIT
