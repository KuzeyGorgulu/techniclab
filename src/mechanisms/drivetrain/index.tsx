import type { MechanismDefinition } from '../../core/types'
import { drive, inclination, cvSpeed } from './model'
import { Scene } from './Scene'

export const drivetrain: MechanismDefinition = {
  id: 'drivetrain',
  name: 'Aktarma ve CV',
  subtitle: 'Tekerlek yukarı çıkarken aks nasıl dönmeye devam eder?',
  camera: [6.3, 8, 13.75],
  floor: -2.376,
  Scene,
  caption: (_, m) =>
    m === 'technic' ? 'Teker → 28 / 20 / 12 → Krank' : 'Krank → 3. vites (1,626) → 3,667 → Teker · 2017',
  defaults: { rpm: 120, direction: 0, angle: 6, height: 5, bump: 1, flow: 1, isolate: 0 },
  controls: [
    {
      key: 'rpm',
      label: 'Giriş devri',
      min: 0,
      max: 300,
      step: 5,
      unit: 'RPM',
      hint: 'Sette tekerlek devri, gerçek görünümde krank devri. Öğretici hız aralığı.',
    },
    { key: 'direction', label: 'Dönüş yönü', min: 0, max: 1, options: ['İleri', 'Geri'] },
    { key: 'angle', label: 'Aksların temel açısı', min: -13, max: 13, unit: '°', manual: true },
    {
      key: 'height',
      label: 'Sağ teker · ek yükseklik',
      min: -13,
      max: 13,
      unit: '%',
      manual: true,
      hint: 'Mil uzunluğunun yüzdesi. Düşey hareketi görmek için oynat.',
    },
    { key: 'bump', label: 'Sağ tekerde tümsek', min: 0, max: 1, toggle: true },
    {
      key: 'flow',
      label: 'Güç akışı',
      min: 0,
      max: 1,
      toggle: true,
      hint: 'Turuncu noktalar iletim yönünü temsil eder. Tork büyüklüğü gösterilmez.',
    },
    { key: 'isolate', label: 'Parça izolasyonu', min: 0, max: 2, options: ['Tümü', 'CV milleri', 'Aktarım'] },
  ],
  presets: [
    { name: 'Düz aks', values: { angle: 0, height: 0, bump: 0, direction: 0, isolate: 0, rpm: 120 } },
    {
      name: 'Tek teker tümsekte',
      values: { angle: 6, height: 5, bump: 1, direction: 0, isolate: 0, rpm: 120 },
    },
    { name: 'Ters dönüş', values: { direction: 1, rpm: 135, isolate: 0 } },
    { name: 'Mafsalları incele', values: { isolate: 1, angle: 12, height: 10, bump: 1, rpm: 160 } },
    { name: 'Oranları izle', values: { isolate: 2, rpm: 80, flow: 1 } },
  ],
  slowdown: 40,
  phaseName: 'Tekerlek açısı',
  rpm: (v, m) => drive(v, m).wheel,
  readings: (v, m, t) => {
    const a = drive(v, m),
      angle = inclination(v, t.time, 1)
    return [
      ['Krank', a.crank.toFixed(1), 'RPM'],
      ['CV girişi', a.wheel.toFixed(1), 'RPM'],
      ['CV çıkışı', cvSpeed(a.wheel, angle).toFixed(1), 'RPM'],
      ['Sağ açı', angle.toFixed(1), '°'],
    ]
  },
  parts: {
    crank: {
      name: 'Krank bağlantısı',
      category: 'Boyuna mil',
      purpose: 'Sette 12 dişli çark krankı döndürür. Gerçekte krank şanzımanın girişini sürer.',
      links: 'Aktarım mili ve V6',
      movement: 'Boyuna eksende dönme',
    },
    pinion: {
      name: 'Pinyon ve ara mil',
      category: 'Aktarım',
      purpose:
        'Sette 20 dişli çarkın konik ve çevresel temasları birlikte çalışır. Gerçekte son oran şanzıman çıkışını tekerlek hızına düşürür.',
      links: 'Diferansiyel, krank tarafı',
      movement: 'Boyuna eksende dönme',
    },
    differential: {
      name: 'Arka diferansiyel',
      category: 'Son aktarım',
      purpose:
        'İki yarım aksın ortalama hızı ile ana mili eşler. Bu deney düz gidişte iki tarafı eşit hızda tutar.',
      links: 'Sağ ve sol CV milleri, pinyon',
      movement: 'Enine eksende dönme',
    },
    cv: {
      name: 'CV mafsalı ve yarım aks',
      category: 'Sabit hızlı bağlantı',
      purpose:
        'Mafsal yön değişimine izin verirken giriş ve çıkış devirlerini eşit tutar. Kırmızı çizgiyi izleyerek mil dönüşünü gör.',
      links: 'Diferansiyel ve göbek',
      movement: 'Kendi ekseninde dönüş ve eksen açısında değişim',
    },
    hub: {
      name: 'Arka göbek',
      category: 'Döner yatak',
      purpose: 'Tekerleği taşır ve dış mafsaldan gelen hareketi janta bağlar.',
      links: 'Yarım aks, jant, salıncaklar',
      movement: 'İç mil döner, dış yatak düşey bir yay çizer.',
    },
    wheel: {
      name: 'Arka tekerlekler',
      category: 'Giriş veya çıkış',
      purpose:
        'Set hareket ettirildiğinde arka tekerlekler motoru sürer. Gerçek otomobilde dönüşü motordan alır.',
      links: 'Göbek ve yol',
      movement: 'Aks etrafında dönme ve tümsekte yer değiştirme',
    },
    arms: {
      name: 'Süspansiyon kolları',
      category: 'Öğretici yaklaşım',
      purpose:
        'Basitleştirilmiş paralel kollar, göbeğin sabit uzunluktaki mil çevresinde hareketini gösterir.',
      links: 'Göbek ve iç taşıyıcı',
      movement: 'Sabit iç pim çevresinde salınım',
    },
    transmission: {
      name: 'Çift kavramalı şanzıman',
      mode: 'real',
      category: 'Temsili blok',
      purpose:
        'Ford 2017 teknik föyündeki yedi orandan üçüncüsü sabit tutulur. Motor devri 1,626’ya bölünür. Son aktarımın oranı ayrıca 3,667’dir.',
      links: 'Krank ve son aktarım mili',
      movement: 'Giriş ve çıkış milleri farklı hızlarda döner.',
    },
  },
  learn: {
    what: 'Aktarma, birbirine bağlı miller üzerinden dönme hareketi iletir. CV, sabit açısal hız mafsalı anlamına gelir.',
    why: 'Süspansiyon çalışınca tekerlek göbeği yer değiştirir. İki uçtaki mafsallar milin açısını değiştirerek bu harekete izin verir.',
    how: 'Turuncu noktalar sette iki tekerlekten merkeze, ardından kranka gider. Gerçek görünümde yön tersine döner. Geri dönüşte miller ters dönerken hangi tarafın hareketi verdiği değişmez.',
    physics:
      'Dıştan kavraşan paralel çarklarda ω₂ = −ω₁·z₁/z₂. Sette düz gidişte |ωkrank| = |ωteker| × 28/20 × 20/12. Referans eksenleri dik olan konik çift için yön eksen seçimine bağlıdır. İdeal CV’de ωgiriş = ωçıkış. Tek bir kardan mafsalında açılı çalışmada anlık hız dalgalanabilir.',
    difference:
      'Sette değiştirilebilir vites veya şanzıman yoktur. Gerçek araç verisi · Ford 2017’de üçüncü vites 1,626 ve son oran 3,667. Öğretici yaklaşım · Temsili blok, mafsal kesitleri ve paralel kollar kullanılır. Sürtünme ve tork kayıpları hesaplanmaz.',
    experiment:
      'Tek teker tümsekte deneyini oynat. Sağ açı değişirken iki CV devrini karşılaştır. Ardından ters dönüşte krank ve tekerlek işaretlerinin nasıl değiştiğini incele.',
  },
  build: {
    stage: 'Arka göbeklerden krank miline',
    pages: 's. 17–19, 51–55 · adım 7–11, 70–74',
    steps: [
      'Yan dişlilerin yuvalarını diferansiyele yerleştir.',
      '9. adımda iki göbeği 5L CV millerine bağla. Kolları karşılıklı kapat.',
      'Motor yerleşince 70. adımda küçük dişliyi, 73. adımda açık kahve dişliyi tak.',
    ],
    caution: 'Mil ucunu yuvaya hizala. Dişlileri yan yüzeylerinden çerçeveye sıkıştırma.',
    check:
      'Arka grubu destekleyerek iki göbeği aynı yönde yavaşça çevir. Bir kolu hafifçe kaldırırken pistonların kesintisiz ilerlediğini izle.',
  },
}
