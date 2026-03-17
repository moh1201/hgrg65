# 🌾 كاشف الأدغال الزراعية بالذكاء الاصطناعي

تطبيق ويب يستخدم Claude AI للتعرف على الأدغال في الحقول الزراعية.

## 📁 هيكل المشروع

```
weed-detector/
├── public/
│   └── index.html       ← واجهة التطبيق
├── api/
│   └── analyze.js       ← Serverless function (الخادم الوسيط)
├── vercel.json          ← إعدادات Vercel
└── README.md
```

---

## 🚀 خطوات النشر على Vercel (مجاناً)

### 1. رفع المشروع على GitHub
```bash
git init
git add .
git commit -m "first commit"
git remote add origin https://github.com/USERNAME/weed-detector.git
git push -u origin main
```

### 2. ربط GitHub بـ Vercel
1. اذهب إلى [vercel.com](https://vercel.com) وسجّل دخول بحساب GitHub
2. اضغط **"Add New Project"**
3. اختر هذا الـ repository
4. اضغط **Deploy**

### 3. إضافة مفتاح Anthropic API ⚠️ مهم جداً
1. في لوحة Vercel → اذهب إلى **Settings → Environment Variables**
2. أضف متغير جديد:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** `sk-ant-xxxxxxxxxxxxxxxx` ← مفتاحك من [console.anthropic.com](https://console.anthropic.com)
3. اضغط **Save**
4. اذهب إلى **Deployments** واضغط **Redeploy**

### 4. ✅ التطبيق جاهز!
ستحصل على رابط مثل: `https://weed-detector.vercel.app`

---

## 🔑 كيف تحصل على مفتاح API؟
1. اذهب إلى [console.anthropic.com](https://console.anthropic.com)
2. سجّل حساب مجاني
3. اذهب إلى **API Keys** → **Create Key**
4. انسخ المفتاح وأضفه في Vercel

---

## ⚙️ التقنيات المستخدمة
- **Frontend:** HTML, CSS, JavaScript (vanilla)
- **Backend:** Vercel Serverless Functions (Node.js)
- **AI:** Anthropic Claude API (Vision)
