# kemplete.com

Kemal Yılmaz'ın portföy sitesi. Astro ile kurulu statik site; İngilizce kök
dizinde (`/`), Türkçe `/tr/` altında. Her sayfa bir kez yazılır, iki dil aynı
görünümleri paylaşır.

## Çalıştırma

```
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ klasörüne statik çıktı
```

## İçerik nerede

- Oyunlar: `src/data/games.ts`. `flagships` büyük oyunlar, `small` küçükler. `slug` sayfa adresini üretir.
- Üye bilgileri ve yarışmalar: `src/data/member.ts`
- Ad ve e-posta: `src/data/site.ts`
- Arayüz metinleri: `src/i18n/ui.ts`
- Görseller ve videolar: `public/media/<slug>/`

## Yayın

Cloudflare Workers'a bağlıdır. `main` dalına her push otomatik yayınlanır.
Build komutu `npm run build`, çıktı dizini `dist`.

`worker/index.js` dosyalardan önce çalışır: poppanda.net'i boş sayfa olarak tutar,
www.kemplete.com'u kemplete.com'a yönlendirir.
