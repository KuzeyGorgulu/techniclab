# TechnicLab V0.1 · Doğrulama kaydı

Yedi mekanizma aynı yerel uygulamada çalışır. Aşağıdaki testler model davranışını, görüntüler ise sunumunu belgeler. Görüntüler yerel `evidence/` klasöründe tutulur. Yeni bir kopyada `npm.cmd run e2e` komutuyla tekrar üretilebilir.

| Mekanizma | Sayısal test | Tarayıcı görüntüleri | Doğruluk sınırı |
|---|---|---|---|
|Diferansiyel|[Ortalama hız, ters dönüş, tek teker ve taşıyıcı sabit](../src/mechanisms/differential/model.test.ts)|[Technic](../evidence/differential/technic-0.png) · [Gerçek](../evidence/differential/real-0.png) · [Patlatma](../evidence/differential/technic-exploded.png) · [Telefon](../evidence/differential/real-mobile.png)|28/20 set oranı. GT oranını temsil eden 44/12, doğrulanmış GT diş adetleri değildir. LSD yalnızca nitel.|
|V6|[0°, 90°, 180°, 360°, geçersiz boyut ve altı biyelin uzunluğu](../src/mechanisms/engine/model.test.ts)|[Technic](../evidence/engine/technic-0.png) · [Gerçek](../evidence/engine/real-0.png) · [Patlatma](../evidence/engine/technic-exploded.png) · [Telefon](../evidence/engine/real-mobile.png)|Strok 86,7 mm. Gerçek moddaki 90° sıra açısı, biyel boyu ve pim fazları öğretici.|
|Direksiyon|[Kremayer yolu, simetri, tüm aralıkta sabit rot boyu](../src/mechanisms/steering/model.test.ts)|[Technic](../evidence/steering/technic-0.png) · [Gerçek](../evidence/steering/real-0.png) · [Patlatma](../evidence/steering/technic-exploded.png) · [Telefon](../evidence/steering/real-mobile.png)|Geometri temsilidir. İdeal Ackermann çizgileri yalnızca gerçek modda.|
|Süspansiyon|[Hooke, enerji, statik yük, sabit adım çözümü, kol ve itme çubuğu uzunlukları, burulma uçları](../src/mechanisms/suspension/model.test.ts)|[Technic](../evidence/suspension/technic-0.png) · [Gerçek](../evidence/suspension/real-0.png) · [Patlatma](../evidence/suspension/technic-exploded.png) · [Telefon](../evidence/suspension/real-mobile.png)|Kütle, sertlik ve sönüm varsayımlarıyla dört bağımsız köşe. Sette sönüm yok.|
|Aktarma ve CV|[Dişli yönü ve oranı, sıfır devir, mafsal açısı, mil boyu](../src/mechanisms/drivetrain/model.test.ts)|[Technic](../evidence/drivetrain/technic-0.png) · [Gerçek](../evidence/drivetrain/real-0.png) · [Patlatma](../evidence/drivetrain/technic-exploded.png) · [Telefon](../evidence/drivetrain/real-mobile.png)|Açılı aks sabit hız kısıtıyla çalışır. Gerçekte 2017 oranlarıyla sabit üçüncü vites örneği.|
|Arka kanat|[Kol uzunlukları, sıfır hız, kuvvet yönü, hızın karesi ve V-Max](../src/mechanisms/wing/model.test.ts)|[Technic](../evidence/wing/technic-0.png) · [Gerçek](../evidence/wing/real-0.png) · [Patlatma](../evidence/wing/technic-exploded.png) · [Telefon](../evidence/wing/real-mobile.png)|Direnç 200 km/sa kapalı V-Max durumunda yaklaşık 1,30 kN. Diğer katsayılar öğretici.|
|Şasi|[Montaj hareket sınırları, pimler ve bölge izolasyonu](../src/mechanisms/chassis/model.test.ts)|[Technic](../evidence/chassis/technic-0.png) · [Gerçek](../evidence/chassis/real-0.png) · [Patlatma](../evidence/chassis/technic-exploded.png) · [Telefon](../evidence/chassis/real-mobile.png)|Yük yolları nitel. Görsel yerleşim ölçekli CAD veya gerilme sonucu sağlamaz.|

## Yöntem

- 29 Aralık 2026 üretim paketi kontrolünde 7 Playwright testi geçti. Uygulama etkileşimleri, doğrudan ağ seçimi, WebGL 2 olmadan açılış, kayıtlı deney durumu, telefon kaydırması, bellek ve görüntü kontrolleri ayrı senaryolardır. Kayıtlı durum yalnızca açık oturumdaki mekanizmalar arasında korunur.
- `npm.cmd run build` önce `tsc --noEmit`, ardından Vite üretim derlemesini çalıştırır. Vite büyük JavaScript parçası için uyarı verir. Three.js ve yerel geometri ilk açılış paketindedir.
- [Zaman ve sınır testleri](../src/core/motion.test.ts) bozuk değerleri, giriş aralığını, sabit taşıyıcıyı ve görsel hız ölçeğini kapsar. Vitest toplamı 8 dosyada 23 testtir.
- [Playwright](../e2e/lab.spec.ts) üretim paketini yerel 4173 portundan açar. Senaryolarda tarayıcı konsol hataları, yakalanmamış uygulama hataları ve dış HTTP istekleri başarısızlık nedenidir. Kaynak sayfaları yalnızca kullanıcı bağlantılara basarsa açılır.
- [Yerleşim kontrolü](../evidence/layout.json) sayfa genişliğini, ölçüm taşmasını ve görünür etiketlerin birbiriyle çakışmasını denetler. Her mekanizmanın her modunda dört faz ve bir patlatma 1440×900 boyutunda yakalanır. Ayrıca 390×844 boyutunda normal ve patlatılmış durumlar kaydedilir. Böylece 7 × 2 × 7 = 98 PNG üretilir.
- [Bellek sayımları](../evidence/memory.json) aynı WebGL bağlamında her tur sonunda yeniden diferansiyel açıkken alınır. İlk tur ısınmadır. Her ölçümde React Three Fiber'ın boştaki kaynakları serbest bırakabilmesi beklenir. `renderer.info.memory` sayaçları GPU veya JavaScript bellek kullanımının tamamını ölçmez.

Isınma turunda ve beş tam geçişin her birinde 349 geometri ve 3 doku kaydedildi. Ölçümün karşılaştırma noktası Technic modunda diferansiyeldir.

## Fiziksel doğrulama kapsamı

[Kaynak notları](source-notes.md) gerçek verileri, kılavuzdaki bağlantıları ve çıkarımları ayırır. Başsız Chromium'da iki ekran boyutu incelendi. Fiziksel set, gerçek telefon GPU'su, tüm diş yüzeylerinin her açıda kesişme testi, imalat toleransları ve araç ölçüm verileriyle kalibrasyon bu doğrulamada yoktur. Başsız tarayıcının kare hızı performans kanıtı olarak kullanılmadı.
