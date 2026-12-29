# TechnicLab V0.1

Ford GT 42154’ü kurarken elindeki düzeneği iki farklı mühendislik modeliyle karşılaştırabileceğin Türkçe, yerel bir 3B çalışma tezgâhı. Uygulama ön yüz olarak çalışır. Sunucu hesabı, veritabanı, anahtar veya çalışma anında dış bağlantı gerekmez. Kaynak bağlantılarını açmak isteğe bağlıdır.

## Başlangıç

Node.js 22.12+ veya 24 ve WebGL 2 destekleyen bir tarayıcı kullan. Bu proje Windows’ta Node 24 ile çalıştırıldı. Proje dizininde PowerShell komutları aşağıdadır. Diğer sistemlerde npm.cmd yerine npm, npx.cmd yerine npx kullan.

```powershell
npm.cmd ci
npm.cmd run dev -- --port 5173
```

[Yerel tezgâhı aç](http://127.0.0.1:5173/). Kurulu bağımlılıklar varsa ilk komutu atlayabilirsin. Görüşü değiştirmek için sürükle, yakınlaştırmak için tekerleği kullan, sağ tuşla kaydır. Telefonlarda tek parmakla döndür, iki parmakla yakınlaştır veya kaydır.

1. **Hafif viraj** deneyinde 100 RPM taşıyıcı ve 40 RPM hız farkı, sol ve sağ tekerlerde 80 ve 120 RPM verir. Oynat veya alttaki açı sürgüsünü kullan.
2. Bir parçaya veya çağrı etiketine dokun. **Parça** sekmesinde görevini, hareketini ve komşu parçaları incele. Patlatma simgesiyle grupları ayır. Bu görünümde hareketli bağlantılar geçici olarak ayrılır.
3. **Öğren** ile ilişkiyi çözümle. **Yapım** ile kılavuzda hangi adımı kontrol edeceğini bul. Sağ panel kaydırılabilir. Telefonda mekanizma adları yatay kayar.
4. **Gerçek Mühendislik** görünümünde aynı fazdaki temsili araç düzenine bak. Boşluk tuşu oynatma durumunu değiştirir. Düğme odağındayken klavye o düğmeyi çalıştırır.

| Mekanizma | URL kimliği | İncelenecek davranış |
|---|---|---|
| Diferansiyel | differential | Açık diferansiyel, ortalama hız, 28/20, tek teker veya kafes sabit, nitel sınırlı kayma |
| V6 motor | engine | İki sıra, üç krank pimi, altı piston, biyel geometrisi ve ölü noktalar |
| Direksiyon | steering | Pinyon, kremayer, sabit rot boyu ve gerçek modda ideal Ackermann karşılaştırması |
| Süspansiyon | suspension | Tekil teker konumu, statik yük, periyodik yol girdisi ve iki yay sertliği |
| Aktarma ve CV | drivetrain | Düşey teker hareketi sırasında sabit hız, dişli oranı ve ters dönüş |
| Arka kanat | wing | Kol ve bağlantılar, temsili aktüatör, hava freni ve hızın karesiyle değişen kuvvetler |
| Şasi | chassis | Ön, orta ve arka modül, pimler, motor yerleşimi ve nitel yük yolları |

[Örnek inceleme bağlantısı](http://127.0.0.1:5173/?mechanism=engine&mode=real&phase=90&explode=0.4) açılış değerlerini ayarlar. `mode` için `technic` veya `real`, `phase` için 0–360 derece, `explode` için 0–1 kullanılır. Fazın anlamı mekanizmaya göre değişir. Süspansiyonda yol veya yük çevrimi, motorda krank açısıdır.

## Derleme ve doğrulama

[Doğrulama kaydı](docs/verification.md) her mekanizmanın sayısal testini, örnek ekran görüntülerini ve model sınırlarını birlikte gösterir.

```powershell
npm.cmd run build
npm.cmd run preview
npm.cmd test
npx.cmd playwright install chromium
npm.cmd run e2e
```

Build önce TypeScript denetimi yapar, sonra dist/ üretir. Chromium zaten kuruluysa Playwright kurulumunu atla. Playwright üretim paketini yeniden derler ve test sırasında 4173 portunda ayrı bir önizleme başlatır. Bu portta açık bir önizleme çalışıyorsa testten önce kapat. Sadece ekran görüntüleri için `npm.cmd run e2e -- -g "visual matrix"`, sadece bellek için `npm.cmd run e2e -- -g "renderer memory"` çalışır.

- Her sahnenin testi kendi dizininde `model.test.ts` dosyasındadır. Ortak zaman ve giriş testleri `src/core/motion.test.ts` içindedir.
- `evidence/<kimlik>/` altında her mod için 0, 90, 180, 270 derece masaüstü, patlatılmış masaüstü, normal ve patlatılmış telefon görüntüleri bulunur. Örnek dosya adları `technic-90.png`, `real-exploded.png`, `real-mobile.png` ve `technic-mobile-exploded.png`.
- `evidence/memory.json` ısınma ve beş tur sonundaki sayaçları, `evidence/layout.json` yerleşim uyarılarını tutar. Üretilen kanıt klasörü yereldir ve Git dışında bırakılır. Başsız tarayıcının yazılımsal GPU’su masaüstü performans ölçütü değildir.

## Tasarım ve sınırlar

React, TypeScript, Vite, Three.js, React Three Fiber, Drei, Lucide, Vitest ve Playwright kullanılır. Fontsource paketleri Inter ve IBM Plex Mono yazı tiplerini Türkçe karakterlerle birlikte yerel sunar. Durum React kancaları, hareket saati ise sahnelerle paylaşılan bir referans üzerinden yönetilir. [Mimari ve genişletme](ARCHITECTURE.md) ile [kaynak notlarını](docs/source-notes.md) inceleyebilirsin.

- **Sette doğrulandı** mekanizma işlevini ve yapım sırasını belirtir. Özgün parametrik parçalar tüm setin bire bir CAD kopyası değildir. LEGO 1468, Brickset 1466 parça bildirir.
- **Gerçek araç verisi** ilgili kaynakta bulunan özellikler içindir. 2017 Avrupa föyü ve 2022 kullanım kılavuzu ayrıdır. 2022 için doğrulanmayan 2017 oranları ve boyutları yalnızca karşılaştırma değeridir.
- **Öğretici yaklaşım** deney girdileri, görsel oranlar, temsili kollar ve yaklaşık geometriler içindir. Gerçek mod da temsili bir mühendislik modelidir. Açık diferansiyelin hız ilişkisi sürtünme torku hesabı sağlamaz. Kanat kuvvetleri için yalnızca kapalı V-Max sürüklemesi mutlak değerdir. Süspansiyon tek köşelik doğrusal sistemle modellenir. Diş profilleri ve boşluklar üretim toleranslarıyla doğrulanmadı. CFD, FEA ve çarpışma çözümü yoktur.

## Yol haritası

V0.2 çoklu set, V0.3 model ve kılavuz içe aktarma, V0.4 isteğe bağlı analiz, V1.0 genel mekanik platform hedeflenir. Bu sürüm tek Ford GT profiliyle çalışır.
