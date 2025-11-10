# Girlfriend.ai Continuous Testing Platform - Kapsamlı Manual

**Versiyon**: 1.0  
**Tarih**: Kasım 2025  
**Dil**: Türkçe/İngilizce

---

## 1. Proje Özeti

Bu proje, **girlfriend.ai** platformunun otomatik olarak ve sürekli bir şekilde test edilebilmesi için geliştirilmiş kapsamlı bir test platformudur. Platform, belirli senaryoları sırayla çalıştırır, sonuçları kaydeder ve hata durumunda Slack veya Telegram üzerinden bildirim gönderir.

### 1.1 Amaç

- girlfriend.ai platformunun tüm temel işlevlerinin düzenli olarak test edilmesi
- Hataların otomatik olarak tespit edilmesi
- Test sonuçlarının gerçek zamanlı olarak izlenmesi
- Hata durumunda anında bildirim alınması

### 1.2 Temel Özellikler

| Özellik | Açıklama |
|---------|----------|
| **Otomatik Test Çalıştırma** | Her saat başında otomatik olarak testler çalışır |
| **Çok Companion Desteği** | Tüm 4 AI Companion ile test edilir |
| **Gerçek Zamanlı Dashboard** | Test sonuçlarını web arayüzünde izleyin |
| **Hata Bildirimleri** | Telegram veya Slack üzerinden anında bildirim |
| **Ekran Görüntüsü Kaydı** | Hata anında otomatik ekran görüntüsü alınır |
| **Detaylı Raporlama** | Tüm test sonuçları veritabanında kaydedilir |

---

## 2. Teknik Gereksinimler

### 2.1 Yazılım Gereksinimleri

- **Node.js**: v22.13.0 veya üzeri
- **pnpm**: v10.4.1 veya üzeri
- **Playwright**: v1.56.1
- **MySQL/TiDB**: Veritabanı için
- **Express**: v4.21.2 (Backend)
- **React**: v19.1.1 (Frontend)

### 2.2 Sistem Gereksinimleri

- **İşletim Sistemi**: Linux, macOS, Windows
- **RAM**: Minimum 2GB
- **Disk Alanı**: Minimum 500MB
- **İnternet Bağlantısı**: girlfriend.ai erişimi için gerekli

### 2.3 Harici Hizmetler

- **girlfriend.ai**: Test edilecek platform
- **Telegram Bot** (isteğe bağlı): Bildirimler için
- **Slack Webhook** (isteğe bağlı): Bildirimler için

---

## 3. Kurulum Adımları

### 3.1 Projeyi Klonlama

```bash
git clone https://github.com/yourusername/girlfriend-test.git
cd girlfriend-test
```

### 3.2 Bağımlılıkları Yükleme

```bash
pnpm install
```

### 3.3 Ortam Değişkenlerini Ayarlama

`.env.local` dosyası oluşturun ve aşağıdaki değişkenleri ekleyin:

```env
# girlfriend.ai Test Hesabı
GIRLFRIEND_AI_EMAIL=allinplan@oxdh.com
GIRLFRIEND_AI_PASSWORD=@Test001

# Veritabanı (Manus tarafından otomatik sağlanır)
DATABASE_URL=mysql://user:password@host:port/database

# Telegram Bildirimleri (İsteğe bağlı)
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here

# Slack Bildirimleri (İsteğe bağlı)
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL

# OAuth ve Diğer Sistem Değişkenleri
JWT_SECRET=your_jwt_secret
VITE_APP_ID=your_app_id
OAUTH_SERVER_URL=https://api.manus.im
```

### 3.4 Veritabanını Hazırlama

```bash
pnpm db:push
```

Bu komut, test sonuçlarını depolamak için gerekli tabloları oluşturur.

### 3.5 Geliştirme Sunucusunu Başlatma

```bash
pnpm dev
```

Sunucu `http://localhost:3000` adresinde başlayacaktır.

---

## 4. Test Senaryoları

### 4.1 Senaryo 1: Sohbet Fonksiyonelliği Testi

**Amaç**: Tüm AI Companion'lar ile sohbet işlevinin çalışıp çalışmadığını test etmek.

**Adımlar**:
1. girlfriend.ai'ye giriş yapılır
2. Her AI Companion'a sırayla "Hello" mesajı gönderilir
3. Yanıt alınıp alınmadığı kontrol edilir
4. Yanıt süresi ölçülür
5. Sonuç kaydedilir (başarılı/başarısız)

**Beklenen Sonuç**: Tüm Companion'lardan yanıt alınmalı, yanıt süresi 60 saniye içinde olmalı.

**Başarısızlık Durumu**: Yanıt alınamaması veya zaman aşımı.

### 4.2 Senaryo 2: Resim İsteği Testi

**Amaç**: Resim isteme işlevinin çalışıp çalışmadığını ve G-Point'in doğru şekilde düşülüp düşülmediğini test etmek.

**Adımlar**:
1. girlfriend.ai'ye giriş yapılır
2. Alina Zinchenko'dan resim istenir
3. Resim alınıp alınmadığı kontrol edilir
4. Resmin kilitli olup olmadığı kontrol edilir (plan türüne göre)
5. G-Point bakiyesi ölçülür (öncesi/sonrası)
6. Sonuç kaydedilir

**Beklenen Sonuç**: Resim alınmalı, G-Point doğru şekilde düşülmeli.

**Başarısızlık Durumu**: Resim alınamaması, G-Point düşülmemesi veya yanlış düşülmesi.

### 4.3 Senaryo 3: Ses Mesajı Testi

**Amaç**: Ses mesajı gönderme işlevinin çalışıp çalışmadığını test etmek.

**Adımlar**:
1. girlfriend.ai'ye giriş yapılır
2. AI Companion'dan ses mesajı istenir
3. Ses alınıp alınmadığı kontrol edilir
4. G-Point düşülüp düşülmediği kontrol edilir
5. Sonuç kaydedilir

**Beklenen Sonuç**: Ses mesajı alınmalı, G-Point düşülmeli.

**Başarısızlık Durumu**: Ses alınamaması, G-Point düşülmemesi.

### 4.4 Senaryo 4: G-Point Bakiyesi Kontrolü

**Amaç**: G-Point bakiyesinin doğru şekilde gösterilip gösterilmediğini test etmek.

**Adımlar**:
1. girlfriend.ai'ye giriş yapılır
2. Mevcut G-Point bakiyesi alınır
3. Bakiye değeri kontrol edilir
4. Sonuç kaydedilir

**Beklenen Sonuç**: G-Point bakiyesi doğru şekilde gösterilmeli.

**Başarısızlık Durumu**: Bakiye alınamaması veya hatalı gösterilmesi.

---

## 5. Test Çalıştırma

### 5.1 Manuel Test Çalıştırma

Testleri manuel olarak çalıştırmak için:

```bash
pnpm test:e2e
```

### 5.2 UI ile Test Çalıştırma

Playwright UI'ı açarak testleri izlemek için:

```bash
pnpm test:e2e:ui
```

### 5.3 Debug Modunda Test Çalıştırma

Testleri adım adım debug etmek için:

```bash
pnpm test:e2e:debug
```

### 5.4 Test Raporunu Görüntüleme

Son test çalıştırmasının raporunu görmek için:

```bash
pnpm test:e2e:report
```

---

## 6. Otomatik Zamanlama (Scheduler)

### 6.1 Scheduler'ı Başlatma

Testleri her saat başında otomatik olarak çalıştırmak için:

```bash
pnpm scheduler:start
```

### 6.2 Scheduler Özellikleri

- **Çalışma Sıklığı**: Her saat başında (00:00, 01:00, 02:00, vb.)
- **Otomatik Yeniden Başlatma**: Hata durumunda otomatik olarak yeniden başlar
- **Log Kaydı**: Tüm çalıştırmalar `test-results/logs/scheduler.jsonl` dosyasına kaydedilir
- **Graceful Shutdown**: SIGTERM/SIGINT sinyalleri ile düzgün şekilde kapatılır

### 6.3 PM2 ile Background Service Olarak Çalıştırma

Scheduler'ı background service olarak çalıştırmak için PM2 kullanabilirsiniz:

```bash
# PM2'yi global olarak yükleyin
npm install -g pm2

# Scheduler'ı başlatın
pm2 start scripts/scheduler.mjs --name "girlfriend-ai-tests"

# Logları görüntüleyin
pm2 logs girlfriend-ai-tests

# Scheduler'ı durdurun
pm2 stop girlfriend-ai-tests

# Sistem başladığında otomatik başlat
pm2 startup
pm2 save
```

---

## 7. Web Dashboard

### 7.1 Dashboard'a Erişim

Tarayıcınızda `http://localhost:3000/dashboard` adresine gidin.

### 7.2 Dashboard Özellikleri

**İstatistikler Kartları**:
- Toplam test çalıştırması sayısı
- Toplam test sayısı
- Başarılı test sayısı
- Başarısız test sayısı
- Başarı oranı (%)

**Son Test Çalıştırması**:
- Çalıştırma tarihi ve saati
- Başarılı/başarısız test sayısı
- Toplam süre
- Detaylı test sonuçları

**Test Geçmişi**:
- Son 20 test çalıştırmasının listesi
- Her çalıştırmanın durumu (başarılı/başarısız)
- Çalıştırma süresi

### 7.3 Dashboard Kontrolleri

**Otomatik Yenileme**:
- Açık/Kapalı düğmesi
- Yenileme aralığını seçme (10 saniye, 30 saniye, 1 dakika, 5 dakika)

**Manuel Yenileme**:
- Refresh butonu ile verileri anında yenileyin

---

## 8. Bildirim Sistemi

### 8.1 Telegram Bildirimleri

#### Telegram Bot Oluşturma

1. Telegram'da **@BotFather** ile sohbet başlatın
2. `/newbot` komutunu gönderin
3. Bot adını ve kullanıcı adını belirtin
4. Bot token'ını alın (örn: `123456789:ABCDefGHIjklmNOpqrsTUVwxyz`)

#### Chat ID Bulma

1. Oluşturduğunuz bot'a bir mesaj gönderin
2. Aşağıdaki URL'ye gidin:
   ```
   https://api.telegram.org/bot<BOT_TOKEN>/getUpdates
   ```
3. JSON yanıtında `chat.id` değerini bulun

#### Ortam Değişkenlerini Ayarlama

```env
TELEGRAM_BOT_TOKEN=123456789:ABCDefGHIjklmNOpqrsTUVwxyz
TELEGRAM_CHAT_ID=987654321
```

### 8.2 Slack Bildirimleri

#### Slack Webhook Oluşturma

1. Slack workspace'inize gidin
2. **Apps** bölümüne gidin
3. **Incoming Webhooks** uygulamasını arayın ve yükleyin
4. **New Webhook** oluşturun
5. Webhook URL'sini kopyalayın

#### Ortam Değişkenlerini Ayarlama

```env
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```

### 8.3 Bildirim İçeriği

Bildirim şu bilgileri içerir:

- **Test Adı**: Hangi test başarısız oldu
- **Companion Adı**: Hangi AI Companion'da hata oluştu
- **Hata Mesajı**: Hatanın detaylı açıklaması
- **Ekran Görüntüsü**: Hata anındaki ekran görüntüsü
- **Zaman Damgası**: Hatanın ne zaman oluştuğu
- **Süre**: Test'in ne kadar sürdüğü

---

## 9. Veritabanı Şeması

### 9.1 test_runs Tablosu

Test çalıştırmalarının özet bilgilerini içerir.

| Sütun | Tip | Açıklama |
|-------|-----|----------|
| `id` | INT | Birincil anahtar |
| `timestamp` | TIMESTAMP | Çalıştırma tarihi/saati |
| `totalTests` | INT | Toplam test sayısı |
| `passed` | INT | Başarılı test sayısı |
| `failed` | INT | Başarısız test sayısı |
| `totalDuration` | INT | Toplam süre (ms) |
| `success` | BOOLEAN | Tüm testler başarılı mı |
| `createdAt` | TIMESTAMP | Kaydın oluşturulma tarihi |

### 9.2 test_results Tablosu

Her testin detaylı sonuçlarını içerir.

| Sütun | Tip | Açıklama |
|-------|-----|----------|
| `id` | INT | Birincil anahtar |
| `runId` | INT | Test çalıştırması ID'si |
| `testName` | VARCHAR | Test adı |
| `companionName` | VARCHAR | AI Companion adı |
| `status` | VARCHAR | 'pass' veya 'fail' |
| `timestamp` | TIMESTAMP | Test tarihi/saati |
| `duration` | INT | Test süresi (ms) |
| `details` | TEXT | Detaylı bilgi |
| `errorMessage` | TEXT | Hata mesajı |
| `screenshotUrl` | VARCHAR | Ekran görüntüsü URL'si |
| `createdAt` | TIMESTAMP | Kaydın oluşturulma tarihi |

---

## 10. API Endpoints

### 10.1 Test Sonuçlarını Alma

```
GET /api/trpc/tests.getRuns?limit=50
```

**Yanıt**: Son 50 test çalıştırmasının listesi

### 10.2 Belirli Bir Çalıştırmanın Sonuçlarını Alma

```
GET /api/trpc/tests.getResultsByRunId?runId=1
```

**Yanıt**: Belirtilen çalıştırmanın tüm test sonuçları

### 10.3 Son Çalıştırmanın Detaylı Bilgisini Alma

```
GET /api/trpc/tests.getLatestRun
```

**Yanıt**: Son çalıştırmanın özet ve detaylı sonuçları

### 10.4 İstatistikleri Alma

```
GET /api/trpc/tests.getStatistics
```

**Yanıt**: Genel istatistikler (toplam çalıştırma, başarı oranı, vb.)

### 10.5 Companion'a Göre Geçmişi Alma

```
GET /api/trpc/tests.getCompanionHistory?companionName=Alina%20Zinchenko&limit=20
```

**Yanıt**: Belirtilen Companion'ın son 20 test sonucu

---

## 11. Dosya Yapısı

```
girlfriend-test/
├── tests/
│   ├── test-data.ts              # Test konfigürasyonu ve Companion verileri
│   ├── test-utils.ts             # Test yardımcı fonksiyonları
│   └── girlfriend-ai.spec.ts     # Ana test paketi
├── scripts/
│   ├── test-runner.mjs           # Temel test çalıştırıcı
│   ├── test-runner-enhanced.mjs  # Geliştirilmiş test çalıştırıcı
│   └── scheduler.mjs             # Saatlik zamanlayıcı
├── server/
│   ├── routers/
│   │   └── tests.ts              # Test API endpoint'leri
│   ├── services/
│   │   └── notification.ts       # Telegram/Slack bildirimleri
│   ├── db.ts                     # Veritabanı sorguları
│   └── routers.ts                # Ana router
├── client/src/
│   ├── pages/
│   │   ├── Dashboard.tsx         # Ana dashboard sayfası
│   │   ├── TestResults.tsx       # Detaylı sonuçlar sayfası
│   │   └── Home.tsx              # Ana sayfa
│   └── App.tsx                   # Ana uygulama bileşeni
├── drizzle/
│   └── schema.ts                 # Veritabanı şeması
├── playwright.config.ts          # Playwright konfigürasyonu
├── TESTING_GUIDE.md              # Test rehberi
├── MANUAL.md                     # Bu dosya
└── package.json                  # Proje bağımlılıkları
```

---

## 12. Sorun Giderme

### 12.1 Testler Çalışmıyor

**Sorun**: `pnpm test:e2e` komutu başarısız oluyor

**Çözüm**:
1. girlfriend.ai web sitesine erişebildiğinizi kontrol edin
2. Test hesabı kimlik bilgilerinin doğru olduğunu kontrol edin
3. Playwright'ın doğru şekilde yüklendiğini kontrol edin: `pnpm install`
4. Tarayıcı uyumluluğunu kontrol edin (Chrome/Chromium gerekli)

### 12.2 Veritabanı Bağlantı Hatası

**Sorun**: `DATABASE_URL` hatası

**Çözüm**:
1. `.env.local` dosyasında `DATABASE_URL` değişkenini kontrol edin
2. Veritabanının erişilebilir olduğunu kontrol edin
3. `pnpm db:push` komutunu çalıştırın

### 12.3 Bildirimler Gönderilmiyor

**Sorun**: Telegram/Slack bildirimleri alınmıyor

**Çözüm**:
1. Telegram bot token ve chat ID'sini kontrol edin
2. Slack webhook URL'sini kontrol edin
3. Development sunucusunun çalışıyor olduğunu kontrol edin
4. Sunucu loglarını kontrol edin: `pnpm dev`

### 12.4 Dashboard Boş Görünüyor

**Sorun**: Dashboard'da test sonuçları görünmüyor

**Çözüm**:
1. En az bir test çalıştırması yapın: `pnpm test:e2e`
2. Veritabanının doğru şekilde kurulduğunu kontrol edin: `pnpm db:push`
3. Tarayıcı cache'ini temizleyin
4. Dashboard'ı yenileyin (F5)

---

## 13. Bakım ve İzleme

### 13.1 Logları Kontrol Etme

**Test Sonuçları**:
```bash
cat test-results/test-results.jsonl
```

**Scheduler Logları**:
```bash
cat test-results/logs/scheduler.jsonl
```

### 13.2 Eski Sonuçları Temizleme

30 günden eski ekran görüntülerini silmek için:

```bash
find test-results/screenshots -mtime +30 -delete
```

### 13.3 Yedekleme

Test sonuçlarını yedeklemek için:

```bash
tar -czf test-results-backup-$(date +%Y%m%d).tar.gz test-results/
```

---

## 14. Gelişmiş Yapılandırma

### 14.1 Test Timeout'unu Değiştirme

`tests/test-data.ts` dosyasında:

```typescript
export const TEST_CONFIG = {
  baseURL: 'https://girlfriend.ai',
  timeout: 30000,           // Genel timeout
  navigationTimeout: 30000, // Sayfa yükleme timeout
  responseTimeout: 60000,   // AI yanıt timeout
};
```

### 14.2 Scheduler Sıklığını Değiştirme

`scripts/scheduler.mjs` dosyasında cron ifadesini değiştirin:

```javascript
// Her 30 dakikada bir çalıştırmak için:
const task = cron.schedule('*/30 * * * *', async () => {
  // ...
});

// Her gün saat 3'te çalıştırmak için:
const task = cron.schedule('0 3 * * *', async () => {
  // ...
});
```

### 14.3 Yeni Test Senaryosu Ekleme

`tests/girlfriend-ai.spec.ts` dosyasına yeni test ekleyin:

```typescript
test('Yeni Test - Açıklama', async ({ page }) => {
  const testName = 'new-test';
  const startTime = Date.now();

  try {
    // Test kodunuz burada
    
    const duration = Date.now() - startTime;
    const result: TestResult = {
      testName,
      companionName: 'System',
      status: 'pass',
      timestamp: new Date(),
      duration,
      details: 'Test başarılı',
    };
    await logTestResult(result);
  } catch (error) {
    // Hata işleme
  }
});
```

---

## 15. Sık Sorulan Sorular (SSS)

**S: Testler ne kadar sürer?**  
C: Her test çalıştırması yaklaşık 2-5 dakika sürer. Scheduler her saat başında çalıştığı için yeterli zaman vardır.

**S: Tüm AI Companion'lar test ediliyor mu?**  
C: Evet, sohbet testi tüm 4 Companion'ı test eder. Resim testi şu anda Alina Zinchenko'yu test eder.

**S: Eski test sonuçlarını nasıl silebilirim?**  
C: Veritabanıdan doğrudan silebilir veya `test-results/` klasörünü temizleyebilirsiniz.

**S: Test sonuçlarını dışa aktarabilir miyim?**  
C: Evet, `test-results/test-results.jsonl` dosyası JSONL formatında sonuçları içerir.

**S: Scheduler'ı nasıl durdurabilirim?**  
C: Ctrl+C tuşlarına basın veya PM2 kullanıyorsanız `pm2 stop girlfriend-ai-tests` komutunu çalıştırın.

---

## 16. Destek ve İletişim

Sorularınız veya sorunlarınız için:

1. GitHub Issues'da bir issue açın
2. Test loglarını kontrol edin (`test-results/` klasörü)
3. Dashboard'daki hata mesajlarını inceleyin
4. Sunucu loglarını kontrol edin (`pnpm dev` çıktısı)

---

## 17. Lisans ve Telif Hakkı

Bu proje MIT lisansı altında yayınlanmıştır.

---

**Son Güncelleme**: Kasım 2025  
**Yazar**: Manus AI  
**Versiyon**: 1.0
