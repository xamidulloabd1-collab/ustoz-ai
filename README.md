# UstozAI

UstozAI — o‘zbek, rus va ingliz tillarida ishlaydigan, matematika va ingliz tilini o‘rganish uchun offline-first demo platforma.

## Ishga tushirish

Node.js o‘rnatilgan bo‘lishi kerak. Loyiha papkasida:

```bash
npm install
npm run dev
```

Brauzerda [http://localhost:3000](http://localhost:3000) manzilini oching. Til prefikslari: `/uz`, `/ru` va `/en`; asosiy manzil avtomatik ravishda o‘zbek tiliga yo‘naltiradi.

## Demo imkoniyatlari

- Darslar, testlar va yakunlash uchun XP.
- O‘quv profili, dars jarayoni, test natijalari va XP IndexedDB’da saqlanadi.
- AI Ustoz javoblari lokal bilimlar bazasidan olinadi; server yoki tashqi AI xizmatiga ulanmaydi. Suhbat brauzerning localStorage xotirasida saqlanadi.
- Til va yorug‘/qorong‘i mavzu almashtirgichlari mavjud.

Production build va typecheck:

```bash
npm run typecheck
npm run build
```
# ustoz-ai
