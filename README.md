# Angular starter

[![Deploy on Weblines](https://img.shields.io/badge/Deploy%20on-Weblines-25e07a?style=for-the-badge)](https://console.weblines.ir/deploy?repo=https://github.com/weblines-cloud/angular)

A minimal Angular 22 app (standalone, zoneless, signals), ready to deploy on [Weblines Cloud](https://weblines.ir).

- Listens on `0.0.0.0` and the `PORT` env var (default `3000`), which is what Weblines expects.
- `GET /health` answers `200` for health checks.
- Builds from the `Dockerfile` in this repo.
- Built with `ng build` in a Node stage, served by nginx.
- A refresh on any route returns `index.html`, not 404; hashed files are cached for a year.

## Deploy

Click **Deploy on Weblines** above, or in the console: **New service → Custom app → Git repo**, paste `https://github.com/weblines-cloud/angular`, keep port `3000`.

## Run locally

```bash
npm install
npm start
```

---

<div dir="rtl">

## قالبِ Angular

قالبِ آماده‌ی Angular 22 (standalone، بدونِ zone.js، با signal) برای دیپلوی روی [ابر وب‌لاینز](https://weblines.ir).

- روی `0.0.0.0` و پورتِ متغیرِ `PORT` گوش می‌دهد (پیش‌فرض `3000`)؛ همان چیزی که وب‌لاینز انتظار دارد.
- مسیرِ `/health` برای بررسیِ سلامت جوابِ `200` می‌دهد.
- با `Dockerfile` ِ همین ریپو build می‌شود.
- با `ng build` در مرحله‌ی Node ساخته و با nginx سرو می‌شود.
- رفرش در هر مسیری `index.html` برمی‌گرداند، نه 404؛ فایل‌های hash‌دار یک سال کش می‌شوند.

### دیپلوی

روی دکمه‌ی **Deploy on Weblines** بزنید، یا در کنسول: **سرویس جدید ← اپلیکیشن ← گیت**، آدرسِ `https://github.com/weblines-cloud/angular` را بدهید و پورت را `3000` بگذارید.

</div>
