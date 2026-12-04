# University Attendance Demo — Frontend

هذا المجلد يحتوي على واجهة React/Vite فقط.

## التشغيل المحلي

```bash
npm ci
npm run dev
```

أنشئ ملف `.env` من `.env.example` واضبط:

```text
VITE_API_BASE_URL=http://127.0.0.1:8000
```

## البناء والنشر

```bash
npm ci
npm run build
```

للنشر كـ Static Site:

- Build command: `npm ci && npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_BASE_URL` = رابط Backend

الواجهة تتضمن اختيار مدة المحاضرة، QR فعلي، مشاركة الرابط، تنزيل صورة QR، وملء الشاشة.
