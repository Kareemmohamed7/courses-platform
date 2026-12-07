# منصة كورسات (Front-End)

موقع كورسات بالعربي (React + Vite) جاهز للرفع على GitHub والنشر على Vercel.

## إيه اللي موجود
- الصفحة الرئيسية: 8 كورسات بكروت، فلترة (الكل / برمجة / جرافيك / مونتاج) وبحث.
- صفحة الكورس: الوصف، السعر، التقييم، وقائمة الدروس.
- تسجيل ودخول (تجريبي) + صفحة «كورساتي».
- اشتراك تجريبي (من غير دفع حقيقي) بيفتح الدروس، وتقدر تعلّم الدرس كـ«خلصت».
- لوحة أدمن: إضافة وتعديل وحذف الكورسات والدروس، وإضافة فيديو يوتيوب لكل درس، ومشاهدة الطلبة والاشتراكات.
- كل البيانات بتتحفظ في localStorage بتاع المتصفح (مفيش سيرفر ولا داتابيز).

## التشغيل
```
npm install
npm run dev
```
هيفتح على http://localhost:5173

## البناء
```
npm run build
npm run preview
```
الناتج في فولدر `dist`.

## حساب الأدمن (تجريبي)
- الإيميل: `admin@courses.com`
- كلمة المرور: `admin123`

## ملاحظات
- Front-End بس: مفيش دفع حقيقي ولا سيرفر، والبيانات في متصفح كل زائر لوحده (لو مسحت بيانات المتصفح هترجع للبيانات الأصلية).
- فيديوهات الدروس بتتحط كلينك يوتيوب من لوحة الأدمن (بتشتغل كـembed).

## الرفع على GitHub
1. اعمل حساب على github.com، وبعدين اضغط **New repository**.
2. اسم الريبو: `courses-platform` — خليه Public — **Create repository**.
3. في صفحة الريبو اضغط **uploading an existing file**.
4. من الفولدر عندك اسحب الملفات والمجلدات دي: `src` و `index.html` و `package.json` و `package-lock.json` و `vite.config.js` و `.gitignore` و `README.md`. **ماتسحبش** `node_modules` ولا `dist`. بعدين **Commit changes**.
5. أو من الـTerminal جوه فولدر المشروع:
   ```
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/courses-platform.git
   git push -u origin main
   ```

## النشر على Vercel
1. افتح vercel.com واضغط **Sign up** → **Continue with GitHub**.
2. **Add New** → **Project** → اختار الريبو → **Import**.
3. Framework Preset: **Vite** (غالبًا هيتعرف لوحده). Build Command: `npm run build`. Output Directory: `dist`.
4. اضغط **Deploy**. بعد نص دقيقة هيطلعلك لينك زي `courses-platform.vercel.app`.
5. أي push جديد على GitHub بينشر نسخة جديدة لوحده.
