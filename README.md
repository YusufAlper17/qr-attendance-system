# 🎯 QR Kod Yoklama Sistemi / QR Attendance System

> **📚 Dil Seçimi / Language Selection:**
> - **[🇹🇷 Türkçe Döküman](./README_TR.md)** - Detaylı Türkçe kullanım kılavuzu
> - **[🇬🇧 English Documentation](./README_EN.md)** - Comprehensive English guide

## 📋 Genel Bakış / Overview
Modern, profesyonel ve kullanıcı dostu bir QR kod tabanlı yoklama ve katılım takip sistemi. Şirketler, eğitim kurumları ve etkinlik organizatörleri için tasarlanmış kurumsal çözüm.

*A modern, professional, and user-friendly QR code-based attendance and participation tracking system. Enterprise solution designed for companies, educational institutions, and event organizers.*

## ✨ Özellikler

### 🎨 Kullanıcı Arayüzü
- **Modern ve Profesyonel Tasarım**: Minimal, şık ve işlevsel arayüz
- **Karanlık Mod Desteği**: Göz dostu tema seçenekleri
- **Responsive Tasarım**: Mobil, tablet ve masaüstü uyumlu
- **Skeleton Loading**: Gelişmiş yükleme durumları
- **Animasyonlu Geçişler**: Framer Motion ile akıcı animasyonlar

### 🚀 Hoş Geldin Ekranı
- **İlk Kullanım Rehberi**: Uygulamanın nasıl kullanılacağını anlatan karşılama ekranı
- **Özellik Tanıtımı**: 4 adımda kullanım senaryosu
- **Kullanım Alanları**: Farklı sektörler için örnekler

### 📊 Analytics Dashboard
- **Grafiksel Raporlama**: Recharts ile interaktif grafikler
- **Katılım İstatistikleri**: Pasta, çubuk ve çizgi grafikleri
- **Aylık Trend Analizi**: Zaman bazlı performans takibi
- **Liste Performans Karşılaştırması**: Tüm listelerin detaylı analizi

### 📝 Liste Yönetimi
- **Excel Entegrasyonu**: Mevcut Excel dosyalarını hızlıca yükleyin
- **Hazır Şablonlar**: 6+ sektöre özel liste şablonu
- **Manuel Katılımcı Ekleme**: Tek tek katılımcı ekleme/düzenleme
- **Toplu İşlemler**: Çoklu seçim ile toplu durum değiştirme
- **Liste Kopyalama**: Şablon olarak kullanma özelliği

### 🎨 QR Kod Özelleştirme
- **Renk Seçenekleri**: 6+ hazır tema veya özel renk
- **Boyut Ayarı**: 200-800px arası özelleştirilebilir boyut
- **Hata Düzeltme Seviyesi**: L, M, Q, H seviyeleri
- **Kenar Boşluğu**: Ayarlanabilir margin
- **Önizleme ve İndirme**: Anında önizleme ve PNG indirme

### 📱 QR Tarama
- **Hızlı Tarama**: html5-qrcode ile anlık tarama
- **Gerçek Zamanlı Geri Bildirim**: Başarı/hata mesajları
- **Çoklu Kamera Desteği**: Ön/arka kamera seçimi
- **Otomatik Doğrulama**: Şifreli ve güvenli doğrulama

### 📤 Export Seçenekleri
- **QR Kodları PDF**: Tüm QR kodları tek PDF'de
- **QR Kodları ZIP**: Her QR kod ayrı PNG dosyası
- **Yoklama Excel**: Detaylı katılım raporu
- **Rapor PDF**: Profesyonel katılım raporu
- **Email Paylaşımı**: Mailto link ile kolay paylaşım

### ⌨️ Klavye Kısayolları
- **Ctrl+N**: Yeni liste oluştur
- **Ctrl+S**: QR tarayıcı aç
- **Ctrl+T**: Şablon yöneticisi
- **ESC**: Modalları kapat
- **?**: Kısayol listesini göster

### 🔒 Güvenlik
- **Şifreli QR Kodlar**: Crypto-JS ile güvenli token
- **Geçerlilik Kontrolü**: Zaman bazlı token expiry
- **Offline Çalışma**: IndexedDB ile yerel depolama
- **Veri Gizliliği**: Tüm veriler kullanıcı cihazında

## 🛠️ Teknolojiler

### Frontend
- **React 18**: Modern UI kütüphanesi
- **TypeScript**: Tip güvenli geliştirme
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animasyon kütüphanesi
- **Lucide React**: Modern ikonlar

### State & Data
- **Dexie**: IndexedDB wrapper
- **React Hot Toast**: Bildirim sistemi
- **React Hook Form**: Form yönetimi (planlanmış)

### Charts & Visualization
- **Recharts**: Grafik ve analitik
- **QRCode.js**: QR kod oluşturma
- **html5-qrcode**: QR kod tarama

### Export & Processing
- **jsPDF**: PDF oluşturma
- **jsPDF AutoTable**: PDF tablo desteği
- **SheetJS (xlsx)**: Excel işleme
- **JSZip**: ZIP dosya oluşturma
- **date-fns**: Tarih işlemleri

## 🚀 Kurulum

### Gereksinimler
- Node.js 14+
- npm veya yarn

### Adımlar
```bash
# Projeyi klonlayın
git clone https://github.com/yourusername/qr-attendance-system.git

# Proje dizinine gidin
cd qr-attendance-system

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm start

# Üretim için derleyin
npm run build
```

## 📖 Kullanım

### 1. İlk Kullanım
- Uygulama ilk açıldığında hoş geldin ekranı gösterilir
- "Hemen Başla" butonuna tıklayarak başlayın
- Veya "Atla" ile doğrudan ana ekrana geçin

### 2. Liste Oluşturma
**Seçenek A: Excel ile**
- "Yeni Liste Oluştur" butonuna tıklayın
- Excel dosyanızı yükleyin
- Liste adı ve açıklama girin
- Geçerlilik süresini ayarlayın
- "Liste Oluştur" ile kaydedin

**Seçenek B: Şablon ile**
- "Şablonlar" butonuna tıklayın
- Uygun şablonu seçin
- Bilgileri düzenleyin
- Excel dosyanızı yükleyin

### 3. Katılımcı Yönetimi
- Liste kartına tıklayarak detaylara gidin
- "Katılımcı Ekle" ile manuel ekleme
- Düzenle ikonu ile bilgi güncelleme
- Çoklu seçim ile toplu işlemler

### 4. QR Kod İşlemleri
- "QR Kodları Görüntüle" ile tüm kodları görün
- Özelleştirme yaparak renk/boyut değiştirin
- "QR Tara" ile mobil kameradan tarayın
- PDF veya ZIP olarak indirin

### 5. Raporlama
- Analytics butonuyla istatistikleri görün
- Detaylı grafikler ve trendleri inceleyin
- Excel veya PDF olarak rapor alın

## Ekran Görüntüleri

Uygulamanın temel özelliklerini gösteren ekran görüntüleri:

### Hoş Geldin Ekranı

Karşılama ekranı, uygulamanın özelliklerini ve kullanım senaryolarını tanıtır. Özellik kartları ve hızlı başlangıç seçenekleri sunar.

![Hoş Geldin Ekranı](./public/screenshots/welcome-screen.png)

### Ana Dashboard

Tüm yoklama listelerini tek bir yerden yönetebileceğiniz kontrol paneli. Her liste için özet istatistikler ve hızlı erişim butonları.

![Ana Dashboard](./public/screenshots/dashboard.png)

### Liste Oluşturma Formu

Yeni yoklama listesi oluşturma formu. Liste adı, açıklama ve geçerlilik süresi ayarları.

![Liste Oluşturma Formu](./public/screenshots/create-list-form.png)

### Liste Oluşturma - Excel Yükleme

Excel dosyası yükleme ve önizleme. Katılımcı verilerini Excel'den içe aktararak hızlıca liste oluşturma.

![Liste Oluşturma - Excel Yükleme](./public/screenshots/create-list-modal.png)

### Katılımcı Yönetimi

Detaylı katılımcı görünümü. İstatistik kartları, arama ve filtreleme, toplu işlemler ve export seçenekleri.

![Katılımcı Yönetimi](./public/screenshots/attendance-view.png)

## 🔐 Güvenlik ve Gizlilik

- ✅ Tüm veriler kullanıcı cihazında saklanır
- ✅ Sunucuya veri gönderilmez
- ✅ QR kodlar AES şifreleme ile korunur
- ✅ Token expiry ile zamanaşımı kontrolü
- ✅ HTTPS üzerinden güvenli erişim

## 📱 PWA Desteği

- ✅ Offline çalışma
- ✅ Ana ekrana ekleme
- ✅ Uygulama gibi kullanım
- ✅ Hızlı yükleme

## 🌐 Tarayıcı Desteği

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile Safari
- ✅ Chrome Mobile

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing`)
3. Commit edin (`git commit -m 'feat: Add amazing feature'`)
4. Push edin (`git push origin feature/amazing`)
5. Pull Request açın

## 📄 Lisans

MIT License - Detaylar için LICENSE dosyasına bakın

## 🎯 Kullanım Senaryoları

### Şirketler
- Toplantı yoklaması
- Eğitim katılım takibi
- Etkinlik yönetimi
- Ziyaretçi kaydı

### Eğitim Kurumları
- Ders katılımı
- Seminer takibi
- Sınav yoklaması
- Laboratuvar girişi

### Etkinlik Organizatörleri
- Konferans kayıt
- Workshop katılımı
- Fuar giriş kontrolü
- Sertifika takibi

## 🚀 Gelecek Özellikler

- [ ] QR kod içine logo ekleme
- [ ] Bluetooth beacon entegrasyonu
- [ ] Multi-language tam destek
- [ ] API entegrasyonları
- [ ] Advanced reporting
- [ ] Team collaboration

## 📞 İletişim & Destek

Sorularınız için issue açabilir veya PR gönderebilirsiniz.

---

**⭐ Beğendiyseniz yıldız atmayı unutmayın!** 