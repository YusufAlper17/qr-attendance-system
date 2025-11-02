# Katkıda Bulunma Rehberi | Contributing Guide

🇹🇷 **Türkçe** | 🇬🇧 [English](#english-version)

---

## Türkçe Versiyon

Katkılarınızı bekliyoruz! Bu projeye katkıda bulunmak için lütfen aşağıdaki adımları takip edin.

### 🚀 Başlarken

1. **Projeyi Fork Edin**
   ```bash
   # GitHub'da fork butonuna tıklayın
   ```

2. **Yerel Kopyanızı Oluşturun**
   ```bash
   git clone https://github.com/kullaniciadi/qr-attendance-system.git
   cd qr-attendance-system
   ```

3. **Bağımlılıkları Yükleyin**
   ```bash
   npm install
   ```

4. **Geliştirme Sunucusunu Başlatın**
   ```bash
   npm start
   ```

### 🌿 Dallanma (Branching)

Feature veya fix için yeni bir dal oluşturun:
```bash
git checkout -b feature/ozellik-adi
# veya
git checkout -b fix/hata-adi
```

### 📝 Commit Standartları

Anlamlı commit mesajları kullanın:
```bash
git commit -m "feat: yeni özellik eklendi"
git commit -m "fix: hata düzeltildi"
git commit -m "docs: dokümantasyon güncellendi"
git commit -m "style: kod formatı düzenlendi"
git commit -m "refactor: kod yeniden düzenlendi"
```

### 🧪 Test Etme

Değişikliklerinizi göndermeden önce:
```bash
npm run build
npm test
```

### 📤 Pull Request Gönderme

1. Değişikliklerinizi push edin:
   ```bash
   git push origin feature/ozellik-adi
   ```

2. GitHub'da Pull Request oluşturun
3. PR açıklamasında:
   - Ne değişti?
   - Neden değişti?
   - Nasıl test edildi?

### ✅ Kod Standartları

- TypeScript kullanın
- ESLint kurallarına uyun
- Değişkenler için anlamlı isimler kullanın
- Karmaşık kod için yorum ekleyin
- Responsive tasarıma dikkat edin

### 🐛 Bug Bildirimi

Issue açarken şunları ekleyin:
- Hatanın açıklaması
- Yeniden oluşturma adımları
- Beklenen davranış
- Ekran görüntüleri (varsa)
- Tarayıcı ve sürüm bilgisi

### 💡 Özellik İsteği

Yeni özellik için:
- Özelliğin detaylı açıklaması
- Kullanım senaryosu
- Örnek mockup (varsa)

---

## English Version

We welcome your contributions! Please follow these steps to contribute to this project.

### 🚀 Getting Started

1. **Fork the Repository**
   ```bash
   # Click the fork button on GitHub
   ```

2. **Create Your Local Copy**
   ```bash
   git clone https://github.com/yourusername/qr-attendance-system.git
   cd qr-attendance-system
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Start Development Server**
   ```bash
   npm start
   ```

### 🌿 Branching

Create a new branch for your feature or fix:
```bash
git checkout -b feature/feature-name
# or
git checkout -b fix/bug-name
```

### 📝 Commit Standards

Use meaningful commit messages:
```bash
git commit -m "feat: add new feature"
git commit -m "fix: fix bug"
git commit -m "docs: update documentation"
git commit -m "style: format code"
git commit -m "refactor: refactor code"
```

### 🧪 Testing

Before submitting your changes:
```bash
npm run build
npm test
```

### 📤 Submitting Pull Request

1. Push your changes:
   ```bash
   git push origin feature/feature-name
   ```

2. Create a Pull Request on GitHub
3. In PR description include:
   - What changed?
   - Why did it change?
   - How was it tested?

### ✅ Code Standards

- Use TypeScript
- Follow ESLint rules
- Use meaningful variable names
- Add comments for complex code
- Maintain responsive design

### 🐛 Bug Reports

When opening an issue, include:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Screenshots (if applicable)
- Browser and version info

### 💡 Feature Requests

For new features:
- Detailed description
- Use case scenario
- Example mockup (if available)

---

## 📞 İletişim | Contact

Sorularınız için issue açabilir veya maintainer'lara ulaşabilirsiniz.

For questions, open an issue or contact the maintainers.

