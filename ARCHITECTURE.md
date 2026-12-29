# TechnicLab mimarisi

## Veri akışı

1. `src/vehicle.ts` kaynakları ve mekanizmaları bir `VehicleProfile` içinde sıralar. `src/core/types.ts` arayüzleri tanımlar.
2. `src/App.tsx` mod, deney, seçim ve oynatma durumunu yönetir. `src/core/Panel.tsx` kontrol tanımlarını sürgü, seçenek ve anahtarlara dönüştürür. Girişler `limit` ile sonlu, adımlı ve aralığa uygun hale gelir. İlişkili girdileri `adjust` eşler.
3. `src/core/motion.ts` içindeki `advance` fiziksel RPM’i yavaşlatma katsayısına böler ve geçen süreyi oynatma hızıyla çarpar. Faz radyandır. `aux` ikinci hareket bileşenidir. Örneğin diferansiyelde tekerlek hız farkının yarısını tümleştirir. Süre adımı, sekme askıya alındığında tek karede büyük bir açı atlanmaması için sınırlıdır.
4. `src/core/Viewport.tsx` tek bir Canvas ve yalnızca etkin sahneyi kurar. Mekanizma değişince OrbitControls ve sahne yenilenir. `useFrame` hesap sonucunu doğrudan Three.js nesnelerine yazar. Görünen ölçümler ayrı bir bileşende saniyede sekiz kez yenilenir. Her karede React durum güncellemesi yapılmaz.
5. Her `src/mechanisms/<kimlik>/model.ts` renderer gerektirmeyen sayısal hesapları, `Scene.tsx` sahneyi, `index.tsx` kontrol sınırlarını, deneyleri, ölçümleri, ders ve montaj bilgilerini tutar. Kinematik bileşenlerin parametreleri model dosyalarında tutulur.

## Yeni mekanizma veya araç

- Bir klasör aç. Modeli ve değişmez testlerini yaz. Dereceyi yalnızca arayüz sınırında radyana dönüştür. Ters hareket, sıfır girdi ve uç konumları denetle.
- `MechanismDefinition` içindeki kimliği, kamera konumunu, zemin düzeyini, `defaults`, `controls`, `presets`, `parts`, `learn` ve `build` alanlarını doldur. `rpm` ortak saatin çevrim hızını, `readings` gösterge değerlerini verir. Kullanıcı elle konum veriyorsa `manual: true` kullan. Deney durumunu başlangıçtan yeniden üretmek için `phase` ve `play` ayarla.
- `SceneProps` ile aynı saat, patlatma ve mod değerlerini kullan. Tıklanabilir grupları `Part` ile sar ve etiketin `id` değerini parçaya eşle. İşlev, kategori, temas ve hareket açıklamalarını Türkçe hazırla. Görsel değişimde fizik hesaplarını koru.
- Profili `src/vehicle.ts` içine bağla. Gerekirse `core/icons.tsx` içinde bir SVG yolu ekle. Yeni bir araç için aynı tipte ayrı bir profil tanımlayıp uygulamanın içe aktardığı profili değiştir. V0.1’de araç seçici bulunmaz.
- Doğrulama için `npm.cmd test`, `npm.cmd run build` ve `npm.cmd run e2e` kullan. Yeni kimliği `e2e/lab.spec.ts` içindeki kapsam listesine ekle. Görüntüleri ve bellek sayaçlarını önceki çalışmayla karşılaştır.

## Parçayı değiştirme

`core/parts.tsx` delikli kiriş, teker, silindirik pim, aks, dişli, bağlantı kolu ve yay üretir. Yerel Y yukarı, teker dönme ekseni varsayılan X’tir. Konik dişli çifti ortak tepe noktasından çizilir. Eşleşen geometriyi değiştirdiğinde eksenleri, mafsal merkezlerini ve diş fazını birlikte denetle.

Lisansı doğrulanmış yerel bir ağ eklenecekse modelin birimini ve eksen dönüşümünü bileşenin içinde uygula. Orijini mafsala hizala, mevcut `Part` ve hareketli grubu koru. `model.ts` içinde dosya yükleme yapma. Tek bileşenin sahibi olduğu özel BufferGeometry nesnelerini kaldırırken dispose et. Paylaşılan varlık önbelleklerini her modül değişiminde serbest bırakma. Kullanımdan sonra ısınmış sayaçların kararlı kalmasını ölç.

## Gelecekte analiz

İsteğe bağlı bir analiz katmanı gelecekte profil kimliği, mod, girişler, faz, hesaplanan ölçümler ve kaynak etiketlerini salt okunur bir anlık görüntü olarak alabilir. Önerilen bir deney önce mevcut kontrol aralıklarından geçer. Bugünkü sürümde model servisi, ağ istemcisi, API anahtarı veya dosya içe aktarıcısı yoktur.
