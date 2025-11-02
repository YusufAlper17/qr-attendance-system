# Security Policy | Güvenlik Politikası

## 🔒 Güvenlik / Security

### Türkçe

#### Desteklenen Sürümler

| Sürüm | Destek Durumu |
| ----- | ------------- |
| 1.0.x | ✅ Destekleniyor |

#### Güvenlik Açığı Bildirme

Eğer bir güvenlik açığı bulursanız:

1. **LÜTFEN Public Issue AÇMAYIN**
2. Bunun yerine private olarak bildirin:
   - GitHub Security Advisory kullanın
   - Veya maintainer'lara direkt ulaşın

3. Bildirimde şunları ekleyin:
   - Güvenlik açığının detaylı açıklaması
   - Yeniden oluşturma adımları
   - Etki alanı ve severity tahmini
   - Varsa önerilen çözüm

#### Güvenlik En İyi Uygulamaları

Uygulamayı kullanırken:

- ✅ HTTPS kullanın (özellikle kamera erişimi için)
- ✅ Dependency'leri düzenli güncelleyin
- ✅ Environment variable'ları güvenli tutun
- ✅ Hassas verileri commit etmeyin
- ✅ Güvenilir kaynaklardan deploy edin

#### Veri Güvenliği

Bu uygulama:

- ✅ Tüm verileri kullanıcı cihazında saklar (IndexedDB)
- ✅ Sunucuya veri göndermez
- ✅ QR kodları şifreli token içerir
- ✅ Geçerlilik süresi kontrolü yapar
- ✅ Tracking veya analytics kullanmaz

---

### English

#### Supported Versions

| Version | Support Status |
| ------- | -------------- |
| 1.0.x   | ✅ Supported   |

#### Reporting a Vulnerability

If you discover a security vulnerability:

1. **PLEASE DO NOT open a public issue**
2. Instead, report privately:
   - Use GitHub Security Advisory
   - Or contact maintainers directly

3. Include in your report:
   - Detailed description of vulnerability
   - Steps to reproduce
   - Impact scope and severity estimate
   - Suggested fix if available

#### Security Best Practices

When using the application:

- ✅ Use HTTPS (especially for camera access)
- ✅ Regularly update dependencies
- ✅ Keep environment variables secure
- ✅ Don't commit sensitive data
- ✅ Deploy from trusted sources

#### Data Security

This application:

- ✅ Stores all data on user device (IndexedDB)
- ✅ Doesn't send data to servers
- ✅ QR codes contain encrypted tokens
- ✅ Performs expiry validation
- ✅ No tracking or analytics

---

## 🛡️ Dependencies Security

Düzenli olarak dependency'leri kontrol edin:

```bash
npm audit
npm audit fix
```

Check dependencies regularly:

```bash
npm audit
npm audit fix
```

---

## 📞 Contact | İletişim

For security concerns / Güvenlik sorunları için:
- Use GitHub Security Advisory
- Or open a private discussion

**NOT / NOTE:** Public security issues will be removed.

