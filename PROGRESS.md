# TechnicLab progress

## v0.2 UI and product foundation

- The model library opens the Ford GT workspace and marks custom models as coming soon. Model entries live in `src/models.ts`. The 3D workspace loads on demand, and existing mechanism URLs still open their experiments. The set preview is stored locally. [LEGO set 42154](https://www.lego.com/en-us/product/2022-ford-gt-42154)
- English and dark mode are the defaults. The top bar provides persistent EN/TR and theme controls alongside the supplied Qzeybei wordmark. Bilingual catalogs in `src/i18n` cover controls, readouts, 3D callouts, part descriptions, lessons, build steps and sources.
- Browser checks covered preference persistence across a Chromium restart, navigation, fullscreen, keyboard playback and layouts from 320 to 1440 px. Both languages and themes retain the active experiment when switched.
- TypeScript and the Vite production build passed, along with all 23 unit tests and 10 Chromium end-to-end tests. The 98-view visual matrix covered all seven mechanisms in both simulation modes and reported zero layout violations. Renderer memory held at 349 geometries and three textures through five cycles after warm-up.
- Custom model creation and import remain deferred. Vite still flags the size of the on-demand 3D workspace chunk. Release and deployment are pending.

## v0.1 history

## 1 · Başlangıç
- Klasörde yalnızca references/6456541.pdf vardı. Yerel Git deposu başlatıldı.
- Hedef, ayrı hesap ve çizim katmanları kullanan yedi Türkçe etkileşimli deney. Kurulum ve kaynak incelemesi sürüyor.
- Karar: yerel yazı tipleri ve özgün parametrik parçalar. Kılavuzun kendisi, geçici sayfa görüntüleri ve bağımlılıklar sürüm kontrolü dışında.
- Sırada ortak çekirdek, diferansiyelin tarayıcı kontrolü, ardından paralel modüller ve entegrasyon.

## 2 · Ortak çekirdek ve diferansiyel
- Yerel kılavuz sayfaları görüntülendi. Envanter, 2017 Ford föyü ve 2022 kılavuzu docs/source-notes.md içinde ayrıldı.
- VehicleProfile, MechanismDefinition, kontrollü oynatma, seçim, etiketler, delikli kiriş, pim, aks, yay, teker, dişli ve dört sekme hazır.
- İki diferansiyel testi geçti. Chromium 1440×900 Technic ve temsili gerçek görünümü ile 390×844 Technic kontrol edildi. Patlatma taşması ve dar ekranda etiketler düzeltildi. İlk çalışmada Vite paketleme sorunu için Drei alt modülleri seçildi.
- Sırada altı modül, daha ayrıntılı diş kontrolü, uygulama testleri ve tüm görünümlerin karşılaştırması var.

## 3 · Yedi mekanizmanın entegrasyonu
- Altı mekanizma üç paralel iş paketinde üretildi. Kesintiden sonra diskteki yedi mekanizma ve testleri kontrol edildi. Süspansiyon ve şasi profil listesine bağlandı.
- İlk Vitest turunda 8 dosya, 22 test geçti. Daha önce izlenen üçlü geçişte tur başına 122 ek geometriye neden olan özel ağların temizliği düzeltildi. Aynı tekrarda sayaç 349 geometri ve 3 dokuya döndü.
- Görevler: tüm sahnelerin tarayıcı testlerini, telefon ve masaüstü faz incelemesini, yedi mekanizmalı bellek tekrarını ve belgeleri tamamla. Şasi birleştirmesi ve aerodinamik model öğretici düzeydedir.

## 4 · Mekanik düzeltmeler ve üretim tarayıcısı
- V6 yan çubukları desteklere bağlandı, krank ekseni pim aralığında iki parçaya ayrıldı. Burulma çubuğu çizgisi, şasi ucundaki dönme sıfıra inecek şekilde düzenlendi. Düz dişlinin kenar pahı azaltıldı.
- Tarayıcıdaki ilk ekran görüntüsü taramasında çakışan aktarma etiketleri ayrıldı. Mekanizma değişiminde deney ayarları ve faz geri yükleniyor. Sahne durakladığında gereksiz kareler çizilmiyor.
- İlk üretim paketinde 98 ekran görüntüsü alındı. İlk bellek testi son çizim anının sayacını okuduğu için tutarsız sonuç verdi. Üretim paketinde boşta temizlik sonrası canlı sayaçlarla tekrarlanan bağımsız test, ısınmadan sonraki her turda 349 geometri ve 3 doku buldu.
- Vitest 23/23 geçti. Son mobil kaydırma ve ayar saklama denetimleriyle birlikte tüm Playwright koşusu sürüyor.

## 5 · Teslim doğrulaması
- Yedi mekanizma, iki görünüm, yapım ve öğrenme içerikleri, etkileşimler, README ve mimari belgesi hazır. Test ve görsel yolları docs/verification.md içinde.
- Vite üretim derlemesi ve TypeScript geçti. Vitest 23/23, Chromium üretim paketi Playwright 7/7 geçti. Son mobil konum düzenlemesinden sonra telefon ve görüntü denetimleri ayrıca 2/2 geçti. İzlenen senaryolarda konsol veya sayfa hatası kaydedilmedi.
- 98 PNG dosyasının boyutu ve bütünlüğü kontrol edildi. Her mekanizma ve modda 0°, 90°, 180°, 270° sırasındaki komşu fazların merkez görüntüleri farklı. Masaüstü ve telefon görünümleri incelendi. Son etiket/taşma taramasında uyarı yok. Isınma ve 5 turun tamamında 349 geometri, 3 doku.
- Tarayıcıda görülen saydam muhafazanın arkasındaki parçaları seçme, geç yüklenen yazı tipi ve telefon patlatma kontrolü düzeltildi. Yerel Git sahipliği ilk sanal çalışma hesabından proje sahibine düzeltildi. Global Git ayarı değiştirilmedi.
- Vite büyük paket uyarısı var. Fiziksel setle devir, diş boşluğu, üretim toleransı ve donanım FPS doğrulaması yapılmadı. Sonraki adım fiziksel sette 28 → 20 → 12 zincirini işaretli bir turla ölçmek. Uzak depoya aktarım ve dağıtım yapılmadı.
