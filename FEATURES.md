# Trading Journal — Özellik Listesi

> Her maddeyi incele, istediklerini seç. ✅ = önerilen (çekirdek), ⭐ = nice-to-have, 🔮 = ileride

---

## A. GİRİŞ & GÜVENLİK

| # | Özellik | Açıklama | Öncelik |
|---|---------|----------|---------|
| A1 | Google ile giriş | Supabase OAuth | ✅ Zorunlu |
| A2 | Apple ile giriş | Supabase OAuth | ✅ Zorunlu |
| A3 | GitHub ile giriş | Supabase OAuth | ✅ Zorunlu |
| A4 | Onay kutusu (consent) | İlk girişte modal: "Tüm tradeleriniz kayıt ediliyor" | ✅ Zorunlu |
| A5 | Login guard | Giriş yapmadan hiçbir veri görünmez | ✅ Zorunlu |
| A6 | Oturum süresi / refresh | JWT otomatik yenileme | ✅ |
| A7 | Çıkış yap (logout) | Tüm cihazlardan çıkış | ✅ |
| A8 | E-posta ile giriş | Magic link veya şifre | ⭐ |
| A9 | 2FA (iki faktörlü) | TOTP authenticator | 🔮 |
| A10 | Hesap silme | GDPR uyumlu tam silme | ⭐ |

---

## B. TRADE GİRİŞİ & YÖNETİMİ

| # | Özellik | Açıklama | Öncelik |
|---|---------|----------|---------|
| B1 | Manuel trade girişi | Sembol, yön, fiyat, lot, SL/TP, not | ✅ Zorunlu |
| B2 | Trade düzenleme | Mevcut trade'i güncelle | ✅ |
| B3 | Trade silme | Onay ile sil | ✅ |
| B4 | Trade listesi | Tablo görünümü, sayfalama | ✅ Zorunlu |
| B5 | Trade detay sayfası | Tek trade'in tüm bilgisi | ✅ |
| B6 | Hızlı giriş modu | Mobilde minimal form | ⭐ |
| B7 | Toplu import (CSV) | Excel/CSV'den trade yükle | ⭐ |
| B8 | Toplu export (CSV/PDF) | Trade'leri dışa aktar | ⭐ |
| B9 | Trade kopyalama | Mevcut trade'i template olarak kopyala | ⭐ |
| B10 | Açık pozisyon takibi | Henüz kapanmamış trade'ler | ✅ |
| B11 | Kapanmış pozisyon arşivi | Geçmiş trade'ler | ✅ |
| B12 | Ekran görüntüsü ekleme | Trade'e screenshot attach | ⭐ |
| B13 | Sesli not | Mikrofon ile not kaydı | 🔮 |
| B14 | Broker API entegrasyonu | Otomatik trade çekme (MetaTrader, Binance vb.) | 🔮 |

### B — Trade Alanları (formda ne olsun?)

| Alan | Açıklama | Seç |
|------|----------|-----|
| Sembol (BTCUSD, EURUSD...) | ✅ | |
| Yön (Long / Short) | ✅ | |
| Giriş fiyatı | ✅ | |
| Çıkış fiyatı | ✅ | |
| Lot / miktar | ✅ | |
| Stop Loss | ✅ | |
| Take Profit | ✅ | |
| P&L (otomatik hesap) | ✅ | |
| P&L % | ✅ | |
| Komisyon / fee | ⭐ | |
| Swap / overnight | ⭐ | |
| Kaldıraç (leverage) | ⭐ | |
| Timeframe (1m, 5m, 1H, 4H, D) | ⭐ | |
| Strateji etiketi | ✅ | |
| Duygu durumu (FOMO, disiplinli, korku...) | ⭐ | |
| Setup tipi (breakout, reversal, trend...) | ⭐ | |
| Not / yorum (serbest metin) | ✅ | |
| Tarih / saat (açılış & kapanış) | ✅ | |
| Piyasa türü (Forex, Kripto, Hisse, Vadeli) | ⭐ | |
| Hesap türü (Demo / Real) | ⭐ | |

---

## C. DASHBOARD & ANALİTİK

| # | Özellik | Açıklama | Öncelik |
|---|---------|----------|---------|
| C1 | Günlük P&L özeti | Bugünkü kâr/zarar | ✅ |
| C2 | Haftalık / aylık P&L | Dönemsel özet | ✅ |
| C3 | Win rate (kazanma oranı) | % hesabı | ✅ |
| C4 | Ortalama R:R (risk/reward) | Ortalama risk-ödül oranı | ✅ |
| C5 | Toplam trade sayısı | Genel istatistik | ✅ |
| C6 | Max drawdown | En büyük düşüş | ⭐ |
| C7 | Equity curve grafiği | Bakiye eğrisi | ⭐ |
| C8 | P&L takvim heatmap | Günlük renkli takvim | ⭐ |
| C9 | Sembol bazlı performans | Hangi sembolde iyi/kötü | ⭐ |
| C10 | Strateji bazlı performans | Hangi strateji işe yarıyor | ⭐ |
| C11 | Saat bazlı performans | Hangi saatlerde daha iyi | 🔮 |
| C12 | Duygu durumu analizi | Duygu vs sonuç korelasyonu | 🔮 |
| C13 | Streak takibi | Ardışık kazanma/kaybetme serisi | ⭐ |
| C14 | Hedef belirleme | Aylık hedef kâr, ilerleme çubuğu | ⭐ |
| C15 | Karşılaştırma (dönem vs dönem) | Bu ay vs geçen ay | 🔮 |

---

## D. TEMA & TASARIM

| # | Özellik | Açıklama | Öncelik |
|---|---------|----------|---------|
| D1 | Hazır temalar (6–8 adet) | Dark, Light, Midnight, Ocean, Forest, Sunset, AMOLED | ✅ Zorunlu |
| D2 | Kullanıcı özel tema oluşturma | Ayarlardan renk seç, kaydet | ✅ Zorunlu |
| D3 | Tema önizleme | Kaydetmeden önce gör | ✅ |
| D4 | Tema paylaşma (link/kod) | Temayı başkasıyla paylaş | 🔮 |
| D5 | Font boyutu ayarı | Küçük / Normal / Büyük | ⭐ |
| D6 | Kompakt / geniş layout | Yoğunluk tercihi | ⭐ |
| D7 | Animasyon aç/kapa | Reduced motion desteği | ⭐ |
| D8 | Özel arka plan görseli | Upload veya URL | 🔮 |

---

## E. BAĞIŞ / PAYTR

| # | Özellik | Açıklama | Öncelik |
|---|---------|----------|---------|
| E1 | Header'da "☕ Bana Kahve Al" | Her sayfada görünür | ✅ Zorunlu |
| E2 | Footer'da bağış kutusu | Alt kısımda da | ✅ Zorunlu |
| E3 | Hazır tutarlar | 20, 50, 100, 200, 500, 1000 TL | ✅ Zorunlu |
| E4 | Özel tutar girişi | Kullanıcı istediği miktarı yazar | ✅ Zorunlu |
| E5 | PayTR iframe ödeme | Güvenli ödeme sayfası | ✅ Zorunlu |
| E6 | Başarılı / başarısız callback | Ödeme sonrası yönlendirme | ✅ |
| E7 | Teşekkür sayfası | Ödeme sonrası "Teşekkürler ☕" | ⭐ |
| E8 | Bağış geçmişi (admin) | Kim ne kadar bağışladı (kart bilgisi yok) | ⭐ |
| E9 | Aylık bağış hedefi göstergesi | "Bu ay 500 TL hedef, 320 TL toplandı" | 🔮 |

---

## F. VERİ TOPLAMA (AI EĞİTİMİ)

| # | Özellik | Açıklama | Öncelik |
|---|---------|----------|---------|
| F1 | Anonim trade verisi toplama | Sembol, yön, sonuç, strateji — kişisel bilgi yok | ✅ Zorunlu |
| F2 | Consent log | Onay zaman damgası DB'de | ✅ Zorunlu |
| F3 | Kart bilgisi TOPLANMAZ | PayTR'de kalır, bizde yok | ✅ Zorunlu |
| F4 | Kullanıcı bilgisi TOPLANMAZ (AI için) | Email/isim AI dataset'ine girmez | ✅ Zorunlu |
| F5 | Onay geri çekme | Kullanıcı veri paylaşımını durdurabilir | ⭐ |
| F6 | Veri export (admin) | Anonim dataset indirme | 🔮 |
| F7 | AI trade analizi | "Bu hafta FOMO trade'lerin zarar etti" | 🔮 |
| F8 | AI strateji önerisi | Pattern'lere dayalı öneri | 🔮 |

---

## G. RESPONSIVE & ERİŞİLEBİLİRLİK

| # | Özellik | Açıklama | Öncelik |
|---|---------|----------|---------|
| G1 | Mobile-first tasarım | 320px'den başla | ✅ Zorunlu |
| G2 | Tablet uyumu | 768px+ layout | ✅ |
| G3 | Desktop / geniş ekran | 1280px+ | ✅ |
| G4 | 4K / projeksiyon | 2560px+ fluid scale | ✅ |
| G5 | iPhone SE / 6s test | Küçük ekran optimizasyonu | ✅ |
| G6 | Touch-friendly (44px min) | Parmakla kolay kullanım | ✅ |
| G7 | PWA (ana ekrana ekle) | Mobil app gibi | ⭐ |
| G8 | Offline mod (temel) | Son verileri cache'le | 🔮 |
| G9 | Klavye navigasyonu | Tab ile gezinme | ⭐ |
| G10 | Ekran okuyucu (a11y) | ARIA labels | ⭐ |

---

## H. AYARLAR & PROFİL

| # | Özellik | Açıklama | Öncelik |
|---|---------|----------|---------|
| H1 | Profil düzenleme | İsim, avatar | ✅ |
| H2 | Tema ayarları | Özel tema oluştur/kaydet | ✅ |
| H3 | Para birimi seçimi | TRY, USD, EUR | ⭐ |
| H4 | Saat dilimi | UTC, Europe/Istanbul | ⭐ |
| H5 | Bildirim tercihleri | E-posta / push | 🔮 |
| H6 | Veri dışa aktarma | Kendi verilerini indir (GDPR) | ⭐ |
| H7 | Hesap silme | Tüm veriyi sil | ⭐ |
| H8 | Bağlı hesaplar | Hangi OAuth ile giriş yapılmış | ⭐ |

---

## I. EKSTRA / İLERİDE

| # | Özellik | Açıklama | Öncelik |
|---|---------|----------|---------|
| I1 | TradingView widget entegrasyonu | Grafik göster | 🔮 |
| I2 | Telegram bot bildirimi | Trade hatırlatıcı | 🔮 |
| I3 | Multi-account | Birden fazla trading hesabı | 🔮 |
| I4 | Sosyal feed | Trade'leri paylaş (anonim) | 🔮 |
| I5 | Mentor / koç modu | Başkasının journal'ını gör | 🔮 |
| I6 | Backtest modülü | Geçmiş strateji testi | 🔮 |
| I7 | Risk hesaplayıcı | Position size calculator | ⭐ |
| I8 | Ekonomik takvim | Haber etkinlikleri | 🔮 |
| I9 | Multi-language (TR/EN) | Dil seçimi | ⭐ |
| I10 | Dark/Light otomatik | Sistem temasını takip et | ⭐ |

---

## J. TEKNİK / ALTYAPI

| # | Özellik | Açıklama | Öncelik |
|---|---------|----------|---------|
| J1 | Next.js 15 App Router | Framework | ✅ |
| J2 | Supabase Auth + DB | Backend | ✅ |
| J3 | Tailwind + shadcn/ui | UI kit | ✅ |
| J4 | TypeScript | Tip güvenliği | ✅ |
| J5 | RLS (Row Level Security) | Veri izolasyonu | ✅ |
| J6 | API rate limiting | Kötüye kullanım önleme | ⭐ |
| J7 | Error tracking (Sentry) | Hata takibi | ⭐ |
| J8 | CI/CD (GitHub Actions) | Otomatik test + deploy | ⭐ |
| J9 | E2E testler (Playwright) | Uçtan uca test | 🔮 |
| J10 | Docker (local dev) | Supabase local | 🔮 |

---

## Seçim Yap

Aşağıdaki formatta cevap verebilirsin:

```
✅ Hepsini iste (çekirdek + ⭐)
veya
✅ A1-A7, B1-B12, C1-C5, D1-D3, E1-E6, F1-F4, G1-G6, H1-H2, J1-J5
veya
"Sadece çekirdek (✅ Zorunlu) olanları yap, gerisini sonra ekleriz"
```

Seçimini yap, kodlamaya başlayalım kanka! 🚀
