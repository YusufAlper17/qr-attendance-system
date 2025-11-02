# Deployment Kılavuzu | Deployment Guide

🇹🇷 **Türkçe** | 🇬🇧 [English](#english-version)

---

## Türkçe Versiyon

Bu uygulama çeşitli platformlarda deploy edilebilir. İşte en popüler seçenekler:

### 🌐 Netlify (Önerilen)

**Özellikler:**
- ✅ Otomatik deployment
- ✅ Ücretsiz SSL
- ✅ CDN desteği
- ✅ Form handling
- ✅ Redirect desteği

**Adımlar:**

1. **Netlify hesabı oluşturun:** https://netlify.com

2. **Repository'yi bağlayın:**
   - "New site from Git" seçeneğine tıklayın
   - GitHub hesabınızı bağlayın
   - Repository'yi seçin

3. **Build ayarlarını yapın:**
   ```
   Build command: npm run build
   Publish directory: build
   ```

4. **Deploy edin!**
   - Netlify otomatik olarak build edip yayınlayacak
   - Her git push'ta otomatik re-deploy

**netlify.toml** dosyası zaten yapılandırılmış ✅

### 📦 Vercel

**Adımlar:**

1. Vercel hesabı: https://vercel.com
2. "Import Project" seçin
3. GitHub repository'yi seçin
4. Framework preset: Create React App
5. Deploy!

### 🚀 GitHub Pages

**Adımlar:**

1. **package.json'a ekleyin:**
   ```json
   "homepage": "https://kullaniciadi.github.io/qr-attendance-system"
   ```

2. **GitHub Actions workflow** zaten eklenmiş ✅

3. **Repository Settings:**
   - Settings > Pages
   - Source: GitHub Actions seçin

4. **Deploy:**
   ```bash
   git push origin main
   ```

### 🐳 Docker

**Dockerfile** zaten mevcut ✅

**Adımlar:**

1. **Image oluşturun:**
   ```bash
   docker build -t qr-attendance-system .
   ```

2. **Çalıştırın:**
   ```bash
   docker run -p 3000:3000 qr-attendance-system
   ```

3. **Docker Compose (Opsiyonel):**
   ```yaml
   version: '3.8'
   services:
     web:
       build: .
       ports:
         - "3000:3000"
       volumes:
         - ./src:/app/src
   ```

### ☁️ AWS S3 + CloudFront

**Adımlar:**

1. **Build oluşturun:**
   ```bash
   npm run build
   ```

2. **S3 Bucket oluşturun:**
   - Static website hosting etkinleştirin

3. **Build klasörünü yükleyin:**
   ```bash
   aws s3 sync build/ s3://bucket-name
   ```

4. **CloudFront distribution** oluşturun (opsiyonel)

### 🔧 Manuel Deployment

**Herhangi bir web sunucusu için:**

1. **Build oluşturun:**
   ```bash
   npm run build
   ```

2. **build/ klasörünü** web sunucunuza yükleyin

3. **Nginx örnek yapılandırma:**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/qr-attendance-system/build;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

### 📱 PWA Yapılandırması

Uygulama PWA desteği ile gelir:
- ✅ Service Worker
- ✅ Offline çalışma
- ✅ Manifest.json
- ✅ İkonlar

**Kullanıcılar uygulamayı cihazlarına ekleyebilir!**

---

## English Version

This application can be deployed on various platforms. Here are the most popular options:

### 🌐 Netlify (Recommended)

**Features:**
- ✅ Automatic deployment
- ✅ Free SSL
- ✅ CDN support
- ✅ Form handling
- ✅ Redirect support

**Steps:**

1. **Create Netlify account:** https://netlify.com

2. **Connect repository:**
   - Click "New site from Git"
   - Connect GitHub account
   - Select repository

3. **Configure build settings:**
   ```
   Build command: npm run build
   Publish directory: build
   ```

4. **Deploy!**
   - Netlify will automatically build and publish
   - Auto re-deploy on every git push

**netlify.toml** file is already configured ✅

### 📦 Vercel

**Steps:**

1. Vercel account: https://vercel.com
2. Select "Import Project"
3. Choose GitHub repository
4. Framework preset: Create React App
5. Deploy!

### 🚀 GitHub Pages

**Steps:**

1. **Add to package.json:**
   ```json
   "homepage": "https://username.github.io/qr-attendance-system"
   ```

2. **GitHub Actions workflow** already added ✅

3. **Repository Settings:**
   - Settings > Pages
   - Source: Select GitHub Actions

4. **Deploy:**
   ```bash
   git push origin main
   ```

### 🐳 Docker

**Dockerfile** already available ✅

**Steps:**

1. **Build image:**
   ```bash
   docker build -t qr-attendance-system .
   ```

2. **Run:**
   ```bash
   docker run -p 3000:3000 qr-attendance-system
   ```

3. **Docker Compose (Optional):**
   ```yaml
   version: '3.8'
   services:
     web:
       build: .
       ports:
         - "3000:3000"
       volumes:
         - ./src:/app/src
   ```

### ☁️ AWS S3 + CloudFront

**Steps:**

1. **Create build:**
   ```bash
   npm run build
   ```

2. **Create S3 Bucket:**
   - Enable static website hosting

3. **Upload build folder:**
   ```bash
   aws s3 sync build/ s3://bucket-name
   ```

4. **Create CloudFront distribution** (optional)

### 🔧 Manual Deployment

**For any web server:**

1. **Create build:**
   ```bash
   npm run build
   ```

2. **Upload build/ folder** to your web server

3. **Nginx example configuration:**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/qr-attendance-system/build;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

### 📱 PWA Configuration

The application comes with PWA support:
- ✅ Service Worker
- ✅ Offline functionality
- ✅ Manifest.json
- ✅ Icons

**Users can add the app to their devices!**

---

## 🔒 Güvenlik Notları | Security Notes

- HTTPS kullanın (QR tarayıcı için gerekli)
- Environment variables için .env.local kullanın
- Hassas bilgileri commit etmeyin
- CORS ayarlarını kontrol edin

---

## 📊 Performans Önerileri | Performance Tips

- Gzip compression etkinleştirin
- CDN kullanın
- Cache headers ayarlayın
- Image optimization yapın

---

## 🐛 Sorun Giderme | Troubleshooting

**Build hataları:**
```bash
rm -rf node_modules
npm install
npm run build
```

**Deployment sonrası 404:**
- Redirect kurallarını kontrol edin
- netlify.toml veya vercel.json yapılandırmasını inceleyin

**Kamera çalışmıyor:**
- HTTPS kullandığınızdan emin olun
- Tarayıcı izinlerini kontrol edin

