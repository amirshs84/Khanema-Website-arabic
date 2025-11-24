# راهنمای دانلود تصاویر

## مرحله ۱: اجرای اسکریپت دانلود

در ترمینال یا PowerShell، دستورات زیر را به ترتیب اجرا کنید:

### برای Windows (PowerShell):
```powershell
cd C:\Users\Surface\Documents\Khane
node download-images.js
```

### برای سایر سیستم‌عامل‌ها:
```bash
cd /path/to/Khane
node download-images.js
```

## چه اتفاقی می‌افتد؟

اسکریپت:
1. پوشه `images/` را می‌سازد (اگر وجود ندارد)
2. تمام ۵۶ تصویر Unsplash را دانلود می‌کند
3. با نام‌های مناسب در پوشه `images/` ذخیره می‌کند
4. گزارش موفقیت/خطا نمایش می‌دهد

## مدت زمان

- حدود ۲-۳ دقیقه (بستگی به سرعت اینترنت)
- تصاویری که قبلاً دانلود شده‌اند رد می‌شوند

## خروجی نمونه:

```
🚀 Starting download of 56 images...

⬇ Downloading: slider-wallet.jpg...
✓ Downloaded: slider-wallet.jpg
⬇ Downloading: hero-bedroom.jpg...
✓ Downloaded: hero-bedroom.jpg
...

📊 Download Summary:
   ✓ Successful: 56
   ✗ Failed: 0
   📁 Images saved to: C:\Users\Surface\Documents\Khane\images

✅ Image download complete! You can now use the local images.
```

## مرحله ۲: به‌روزرسانی فایل‌های HTML

بعد از دانلود موفق تصاویر، به من بگویید تا:
- تمام لینک‌های Unsplash را به مسیر لوکال تغییر دهم
- مثال: `https://images.unsplash.com/...` → `images/art-abstract.jpg`

## عیب‌یابی

### خطا: "node is not recognized"
Node.js نصب نیست. از [nodejs.org](https://nodejs.org) نصب کنید.

### خطا: "ECONNREFUSED" یا "Network error"
- اتصال اینترنت را بررسی کنید
- VPN را خاموش/روشن کنید
- دوباره اجرا کنید (تصاویر دانلود شده حفظ می‌شوند)

### برخی تصاویر دانلود نشدند
- اسکریپت را دوباره اجرا کنید
- فقط تصاویر ناقص دانلود می‌شوند

## ساختار پوشه بعد از دانلود:

```
Khane/
├── images/
│   ├── slider-wallet.jpg
│   ├── hero-bedroom.jpg
│   ├── art-abstract.jpg
│   ├── dining-table.jpg
│   └── ... (56 فایل تصویر)
├── index.html
├── product.html
├── download-images.js
└── ...
```

## مزایا

✅ بارگذاری سریع‌تر صفحات
✅ بدون وابستگی به Unsplash
✅ کار آفلاین
✅ قابل کش در مرورگر
✅ کنترل کامل روی تصاویر




