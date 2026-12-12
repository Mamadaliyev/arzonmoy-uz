# ArzonMoy.uz — landing page

Motor moylari uchun ikki tilli (o‘zbek / rus) landing page. **Astro 5** + **Tailwind CSS 4** asosida, to‘liq statik.

## Buyruqlar

```bash
npm install       # bog‘liqliklarni o‘rnatish
npm run dev       # dev server: http://localhost:4321
npm run build     # dist/ ga build qilish
npm run preview   # build natijasini ko‘rish
```

## Struktura

```
src/
├── components/      # Header, Hero, Features, Store, Steps, FAQ, Contact, Footer...
├── data/
│   └── jsonld.ts    # Schema.org (2 ta filial uchun)
├── i18n/
│   └── ui.ts        # Barcha matnlar (uz + ru) + filiallar ma'lumoti
├── assets/
│   └── store/       # Do'kon rasmlari (Astro tomonidan optimize qilinadi)
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro      # O‘zbekcha ( / )
│   └── ru/index.astro   # Ruscha ( /ru/ )
├── styles/
│   └── global.css   # Tailwind + brend ranglari + animatsiyalar
└── types.ts
```

## Nimani qayerdan tahrirlash kerak

| Nima | Fayl |
| --- | --- |
| Telefonlar, Telegram, Instagram, manzillar, ish vaqti | `src/i18n/ui.ts` (yuqoridagi konstantalar + `branches`) |
| Matnlar (uz/ru), sharhlar, savol-javoblar | `src/i18n/ui.ts` |
| Do‘kon rasmlari | `src/assets/store/` (yangilari qo‘shilsa import qiling) |
| Logotip | `src/components/Logo.astro` va `public/brand/` |
| Ranglar (asosiy qizil) | `src/styles/global.css` → `@theme` |
| Bo‘limlar tartibi | `src/pages/index.astro` va `src/pages/ru/index.astro` |

## Haqiqiy ma'lumotlar (manba: Yandex Xarita, 2026-11)

| Filial | Manzil | Telefon | Ish vaqti | Reyting |
| --- | --- | --- | --- | --- |
| Sergeli | Toshkent, No‘g‘oyqo‘rg‘on MFY | +998 98 128 2288 | Dush–Shan 08:00–20:00, Yak 08:00–19:00 | 5.0 (31 sharh) |
| Yashnobod | Toshkent, Katta Qo‘yliq MFY | +998 97 819 55 55 | Har kuni 08:00–20:00 | 5.0 (21 sharh) |

- [Sergeli — Yandex Xarita](https://yandex.uz/maps/org/arzonmoy_uz/137580611857/)
- [Yashnobod — Yandex Xarita](https://yandex.uz/maps/org/arzonmoy_uz/204598070218/)
- Telegram: [@matchanov_servis](https://t.me/matchanov_servis)
- Instagram: [@arzonmoy_uz](https://www.instagram.com/arzonmoy_uz/)
- Sharhlar Yandex Xaritadagi haqiqiy otzivlardan olingan (uz/ru tarjima qilingan).
- Do‘kon rasmlari (`src/assets/store/*.jpg`) ham Yandex Xaritadagi **ArzonMoy.uz** fotosuratlaridan olingan. Hero va «Bizning do‘kon» bo‘limida ishlatiladi. `public/images/og.jpg` — ijtimoiy tarmoq uchun oldindan ko‘rish rasmi.

Barcha «yozish» havolari **Telegram: @matchanov_servis** ga yo‘naltirilgan (`src/i18n/ui.ts` dagi `telegramHref`). WhatsApp o‘rniga to‘liq almashtirildi; Instagram ham **@arzonmoy_uz** ga yangilandi.

## Logotip

Endi **haqiqiy logo** ishlatiladi (`~/Downloads/ARZONMOY.UZ Modern Logo.png` asosida). Original rasmning shaffof bo'sh joylari olib tashlangan va optimallashtirilgan:

- `src/components/Logo.astro` — header/footer uchun `<img>` komponenti
- `public/brand/arzonmoy-logo-full.webp` ( va `.png`) — to'liq «ARZONMOY.UZ» logosi, 1460×165, shaffof fon
- `public/brand/arzonmoy-icon.png` — chapdagi qizil «A» emblemasi
- `public/favicon.ico`, `favicon.png`, `favicon-32x32.png`, `favicon-16x16.png`, `apple-touch-icon.png` — haqiqiy emblemadan yasalgan faviconlar

Eski qo'lda chizilgan SVG variantlari (`arzonmoy-logo-*.svg`) zaxira sifatida qoldirildi, lekin saytda ishlatilmaydi.

Brend rangi: **oq fon + qizil aksent** `#EF3B2D` (logo ham shunga mos). Sarlavhalar va matnlar logoning yumaloq geometrik shakliga mos **Nunito** shriftida (UZ/RU harflarini qo'llab-quvvatlaydi). Asosiy ranglar `src/styles/global.css` → `@theme` da.

## Deploy (Cloudflare Pages)

Sayt to‘liq statik — server kerak emas. `public/_headers` (xavfsizlik + keshlash) tayyor qo‘yilgan. **Repo'da `wrangler.toml` bo'lmasin** — bo'lsa Cloudflare Pages `wrangler deploy` buyrug'ini ishga tushirib, deploy xatosi beradi.

1. Loyihani GitHub’ga yuklang:
   ```bash
   git remote add origin https://github.com/<USERNAME>/arzonmoy-uz.git
   git push -u origin main
   ```
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → repo’ni tanlang.
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output: `dist`
   - Node version: 20 yoki undan yangi
3. **Custom domains** → `arzonmoy.uz` va `www.arzonmoy.uz` qo‘shing.
4. Domeningiz O‘zbekiston registratorida bo‘lgani uchun **DNS ni Cloudflare’ga o‘tkazish eng oson**: Cloudflare sizga 2 ta nameserver beradi (`xxx.ns.cloudflare.com`), ularni registrator panelida qo‘ying. Shunda apex (`arzonmoy.uz`) ham ishlaydi va SSL avtomatik o‘rnatiladi.
   - Agar DNS’ni registratorda qoldirmoqchi bo‘lsangiz: faqat `www` uchun `CNAME` → `<project>.pages.dev` qo‘yish mumkin; asosiy domenni `www` ga yo‘naltirish (redirect) alohida sozlanadi. Cloudflare DNS’ga o‘tish tavsiya etiladi.
5. `site` va canonical/OG manzillar `https://arzonmoy.uz` ga sozlangan (`astro.config.mjs`, `BaseLayout.astro`) — domen o‘zgarsa shu yerlarni yangilang.

Agar Cloudflare avtomatik ravishda `npx wrangler deploy` ni ishga tushirsa: **Settings → Build & deploy → Deploy command** ni bo'shatib qo'ying (yoki `npx wrangler pages deploy dist --project-name arzonmoy-uz` qilib o'zgartiring), keyin qayta deploy qiling.

Alternativ (Git ulamasiz): `npx wrangler pages deploy dist --project-name arzonmoy-uz`.

## Eslatma

**Eslatma:** mahsulot katalogi va narxlar saytdan **to'liq olib tashlangan** — buyurtma va narx so'rovlari telefon / Telegram orqali amalga oshiriladi. Telefonlar, manzillar, ish vaqti, sharhlar va rasmlar haqiqiy manbalardan olingan. Forma hozircha faqat vizual (backend yo'q).

## SEO

- Xizmat sahifalari (`/xizmatlar/…`, `/ru/uslugi/…`) matni — `src/data/services.ts`; filial sahifalari (`/filiallar/…`, `/ru/filialy/…`) matni — `src/i18n/ui.ts` → `subpage.branch`; manzillar — `src/data/routes.ts`.
- Sitemap `src/pages/sitemap.xml.ts` da avtomatik yig‘iladi; kontent sezilarli o‘zgarsa, `LASTMOD` ni yangilang.
