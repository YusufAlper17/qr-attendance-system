# QR Yoklama Sistemi

QR kod kullanarak yoklama yönetimi için modern, çevrimdışı çalışan web uygulaması. React, TypeScript ve Tailwind CSS ile geliştirilmiştir.

![Lisans](https://img.shields.io/badge/lisans-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.x-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8.svg)

## 🌟 Özellikler

### Temel Özellikler
- **📱 QR Kod Oluşturma**: Her katılımcı için özelleştirilebilir geçerlilik süreli benzersiz QR kodlar
- **📸 QR Kod Tarayıcı**: Hızlı yoklama takibi için yerleşik kamera tarayıcı
- **📊 Gerçek Zamanlı İstatistikler**: Görsel istatistikler ve yüzde hesaplamaları ile canlı yoklama takibi
- **📁 Excel İçe/Dışa Aktarma**: Excel'den katılımcı listesi içe aktarma ve yoklama raporları dışa aktarma
- **🌙 Karanlık Mod**: Yumuşak geçişlerle tam karanlık mod desteği
- **🌍 Çoklu Dil**: Türkçe ve İngilizce için tam destek
- **💾 Çevrimdışı Öncelikli**: Veri depolama için IndexedDB kullanarak tamamen çevrimdışı çalışır
- **🎨 Modern Arayüz**: Yumuşak animasyonlarla güzel, duyarlı arayüz

### Gelişmiş Özellikler
- **Toplu İşlemler**: Birden fazla katılımcı üzerinde aynı anda işlem yapma
- **Özel Şablonlar**: Yoklama listesi şablonlarını kaydetme ve yeniden kullanma
- **PDF Raporları**: Yoklama istatistikleriyle kapsamlı PDF raporları oluşturma
- **ZIP Dışa Aktarma**: Tüm QR kodlarını ZIP arşivinde tekil PNG dosyaları olarak indirme
- **E-posta Entegrasyonu**: Hızlı e-posta paylaşım işlevi
- **Arama ve Filtreleme**: Durum filtreleriyle tüm katılımcı verilerinde gelişmiş arama
- **Klavye Kısayolları**: Klavye kısayolları kullanarak verimli gezinme
- **Duyarlı Tasarım**: Masaüstü, tablet ve mobil cihazlarda sorunsuz çalışır

## 🚀 Hızlı Başlangıç

### Gereksinimler
- Node.js 16.x veya üzeri
- npm veya yarn paket yöneticisi

### Kurulum

1. **Depoyu klonlayın**
```bash
git clone https://github.com/yourusername/qr-attendance-system.git
cd qr-attendance-system
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
```

3. **Geliştirme sunucusunu başlatın**
```bash
npm start
```

4. **Tarayıcınızda açın**
```
http://localhost:3000
```

### Production için Derleme

```bash
npm run build
```

Optimize edilmiş production derlemesi `build/` dizininde oluşturulacaktır.

## 📖 Kullanım Kılavuzu

### İlk Yoklama Listenizi Oluşturma

1. **Kontrol panelinde "Yeni Liste Oluştur"** butonuna tıklayın
2. **Liste detaylarını girin**:
   - Liste Adı (örn: "2024 Yıl Sonu Toplantısı")
   - Açıklama (isteğe bağlı)
   - Gün cinsinden Geçerlilik Süresi
3. **Katılımcı bilgileri içeren Excel dosyasını yükleyin**:
   - Excel dosyası en az 2 satır içermelidir (başlık + veri)
   - İlk sütun genellikle isimdir
   - Excel'den gelen tüm sütunlar korunacaktır
4. QR kodlarını oluşturmak için **"Liste Oluştur"** butonuna tıklayın

### Excel Dosya Formatı

Excel dosyanız şu şekilde yapılandırılmalıdır:

| İsim | E-posta | Departman |
|------|---------|-----------|
| Ahmet Yılmaz | ahmet@example.com | IT |
| Ayşe Demir | ayse@example.com | İK |

- İlk satır sütun başlıklarını içermelidir
- Sonraki her satır bir katılımcıyı temsil eder
- Tüm sütunlar sisteme aktarılacak ve gösterilecektir

### QR Kod Tarama

1. **Bir yoklama listesi açın**
2. **Sağ üstteki "QR Tara"** butonuna tıklayın
3. **İstendiğinde kamera erişimine izin verin**
4. **QR kodu kameranın önünde tutun**
5. Sistem otomatik olarak:
   - QR kodunu doğrular
   - Son kullanma tarihini kontrol eder
   - Katılımcıyı gelen olarak işaretler
   - Başarı/hata mesajı gösterir

### QR Kodları Görüntüleme ve İndirme

1. **Bir yoklama listesi açın**
2. **"QR Kodları Görüntüle"** butonuna tıklayın
3. **Arama çubuğunu kullanarak belirli katılımcıları arayın**
4. **İndirme seçenekleri**:
   - Tekil QR kodlar (PNG)
   - Tüm QR kodlar PDF olarak
   - Tüm QR kodlar ZIP dosyası olarak

### Rapor Dışa Aktarma

Sistem birden fazla dışa aktarma seçeneği sunar:

1. **QR Kodları PDF**: Tek bir PDF belgesinde tüm QR kodlar
2. **QR Kodları ZIP**: Her QR kod için tekil PNG dosyaları
3. **Yoklama Excel**: Her kişi için yoklama durumu içeren Excel dosyası
4. **Rapor PDF**: İstatistikler ve yoklama listesi içeren kapsamlı rapor

### Filtre ve Arama Kullanımı

1. **Arama Çubuğu**: Tüm katılımcı bilgilerinde arama yapın (isim, e-posta, departman, vb.)
2. **Durum Filtreleri**:
   - Tümü: Tüm katılımcıları göster
   - Gelen: Sadece giriş yapan katılımcıları göster
   - Gelmeyen: Sadece giriş yapmayan katılımcıları göster
3. **Filtreleri Temizle**: Tüm filtreleri ve arama terimlerini sıfırla

### Toplu İşlemler

1. **Onay kutularını kullanarak birden fazla katılımcı seçin**
2. **"Toplu İşlem"** butonuna tıklayın
3. **İşlem seçin**:
   - Gelen/gelmeyen olarak işaretle
   - Seçili katılımcıları sil
   - Seçili katılımcıları dışa aktar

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

## 🎨 Özelleştirme

### Tema Değiştirme

Sağ üst köşedeki **Ayarlar** simgesine (⚙️) tıklayın:
- Açık ve Koyu modlar arasında geçiş yapın
- Değişiklikler otomatik olarak kaydedilir

### Dil Değiştirme

Sağ üst köşedeki **Ayarlar** simgesine (⚙️) tıklayın:
- İngilizce ve Türkçe arasında geçiş yapın
- Tüm arayüz öğeleri anında güncellenecektir

## 🏗️ Mimari

### Teknoloji Yığını

- **React 18**: Hook'lar ile modern React
- **TypeScript**: Tip güvenli geliştirme
- **Tailwind CSS**: Utility-first CSS framework
- **Dexie.js**: Çevrimdışı depolama için IndexedDB sarmalayıcı
- **QRCode.react**: QR kod oluşturma
- **html5-qrcode**: Kamera tabanlı QR tarama
- **jsPDF**: PDF oluşturma
- **ExcelJS**: Excel dosya işleme
- **JSZip**: ZIP dosya oluşturma
- **Framer Motion**: Yumuşak animasyonlar

### Proje Yapısı

```
qr-attendance-system/
├── src/
│   ├── components/          # React bileşenleri
│   │   ├── common/          # Yeniden kullanılabilir UI bileşenleri
│   │   ├── App.tsx          # Ana uygulama bileşeni
│   │   ├── Dashboard.tsx    # Ana kontrol paneli
│   │   ├── AttendanceView.tsx   # Yoklama listesi görünümü
│   │   ├── QRGenerator.tsx  # QR kod görüntüleyici/oluşturucu
│   │   ├── Scanner.tsx      # QR kod tarayıcı
│   │   └── ...
│   ├── contexts/            # React context'leri
│   │   ├── LanguageContext.tsx  # Çoklu dil desteği
│   │   └── ThemeContext.tsx     # Koyu/açık tema
│   ├── services/            # İş mantığı
│   │   ├── database.ts      # IndexedDB işlemleri
│   │   ├── qrService.ts     # QR kod işlemleri
│   │   ├── exportService.ts # Dışa aktarma işlevleri
│   │   └── cryptoService.ts # Şifreleme/hash
│   ├── types/               # TypeScript tip tanımlamaları
│   ├── utils/               # Yardımcı fonksiyonlar
│   └── hooks/               # Özel React hook'ları
├── public/                  # Statik varlıklar
└── build/                   # Production derleme çıktısı
```

### Veri Depolama

Uygulama yerel veri depolama için **IndexedDB** kullanır:

- **Lists Tablosu**: Yoklama listelerini saklar
- **Attendees Tablosu**: Katılımcı bilgilerini saklar
- **Templates Tablosu**: Liste şablonlarını saklar (gelecek özellik)

Tüm veriler tarayıcınızda yerel olarak saklanır ve hiçbir sunucuya gönderilmez.

## 🔒 Güvenlik ve Gizlilik

- **Çevrimdışı Öncelikli**: Tüm veriler cihazınızda kalır
- **Bulut Depolama Yok**: Hiçbir veri harici sunuculara gönderilmez
- **Şifrelenmiş QR Kodlar**: QR kodlar şifrelenmiş katılımcı ID'leri içerir
- **Geçerlilik Doğrulama**: QR kodlar belirlenen süreden sonra otomatik olarak sona erer
- **İzleme Yok**: Hiçbir analitik veya izleme scripti yok

## 🌐 Tarayıcı Desteği

- ✅ Chrome/Edge (önerilen)
- ✅ Firefox
- ✅ Safari
- ⚠️ Mobil tarayıcılar (tarama için kamera erişimi gerekli)

**Not**: QR kod tarama işlevi için kamera erişimi gereklidir.

## 🐛 Sorun Giderme

### Kamera Çalışmıyor
- **Tarayıcı izinlerini kontrol edin**: Kamera erişimine izin verildiğinden emin olun
- **HTTPS kullanın**: Modern tarayıcılar kamera erişimi için HTTPS gerektirir (localhost hariç)
- **Farklı tarayıcı deneyin**: Bazı tarayıcılar daha iyi kamera desteğine sahiptir

### QR Kodlar Taranmıyor
- **İyi aydınlatma sağlayın**: QR kodların net görünmesi gerekir
- **Sabit tutun**: QR kodu kameranın önünde sabit tutun
- **Son kullanma tarihini kontrol edin**: Süresi dolmuş QR kodlar reddedilecektir
- **Kamera lensini temizleyin**: Cihazınızın kamerasının temiz olduğundan emin olun

### Veriler Kaydolmuyor
- **Tarayıcı depolamasını kontrol edin**: IndexedDB'nin etkin olduğundan emin olun
- **Tarayıcı önbelleğini temizleyin**: Bazen önbellek bozulması sorunlara neden olabilir
- **Gizli modu deneyin**: Uzantı çakışmalarını dışlayın

### Excel İçe Aktarma Hataları
- **Dosya formatını kontrol edin**: Sadece .xlsx dosyaları desteklenir
- **Yapıyı doğrulayın**: En az 2 satır (başlık + veri) olduğundan emin olun
- **Dosya boyutunu kontrol edin**: Çok büyük dosyalar işlenmesi daha uzun sürebilir

## 📱 Mobil Kullanım

Uygulama mobil cihazlarda şu hususlarla çalışır:

- **Dikey Mod**: Dikey yönlendirme için optimize edilmiştir
- **Dokunma Hareketleri**: Tüm etkileşimler için tam dokunma desteği
- **Duyarlı Tasarım**: Çeşitli ekran boyutlarına uyum sağlar
- **Kamera Tarayıcı**: Daha iyi QR kod tarama için arka kamera kullanın

## 🔄 Güncellemeler ve Değişiklik Günlüğü

### Sürüm 1.0.0 (Mevcut)
- ✅ İlk sürüm
- ✅ QR kod oluşturma ve tarama
- ✅ Excel içe/dışa aktarma
- ✅ Karanlık mod desteği
- ✅ Çoklu dil (İngilizce/Türkçe)
- ✅ Çevrimdışı işlevsellik
- ✅ PDF ve ZIP dışa aktarma

## 🤝 Katkıda Bulunma

Katkılar memnuniyetle karşılanır! Lütfen Pull Request göndermekten çekinmeyin.

### Geliştirme İş Akışı

1. Depoyu fork edin
2. Özellik dalı oluşturun (`git checkout -b feature/HarikaBirOzellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Harika bir özellik ekle'`)
4. Dalı push edin (`git push origin feature/HarikaBirOzellik`)
5. Pull Request açın

### Kod Stili

- Tip güvenliği için TypeScript kullanın
- ESLint kurallarını takip edin
- Kod formatlama için Prettier kullanın
- Anlamlı commit mesajları yazın

## 📄 Lisans

Bu proje MIT Lisansı altında lisanslanmıştır - detaylar için LICENSE dosyasına bakın.

## 🙏 Teşekkürler

- QR kod oluşturma: [qrcode.react](https://github.com/zpao/qrcode.react)
- QR kod tarama: [html5-qrcode](https://github.com/mebjas/html5-qrcode)
- İkonlar: [Lucide React](https://lucide.dev/)
- UI Bileşenleri: Tailwind CSS ile oluşturulmuş özel bileşenler

## 📧 Destek

Sorular, sorunlar veya öneriler için:
- GitHub'da issue açın
- Geliştirme ekibiyle iletişime geçin

---

**Kolay yoklama yönetimi için ❤️ ile yapılmıştır**

