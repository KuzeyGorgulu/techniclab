import type { MechanismDefinition, PartInfo } from '../../core/types'
import { cylinderState } from './model'
import { Scene } from './Scene'

const pistons: Record<string, PartInfo> = Object.fromEntries(
  Array.from({ length: 6 }, (_, i) => [
    'p' + (i + 1),
    {
      name: 'Piston ' + (i + 1),
      category: i < 3 ? 'A sırası' : 'B sırası',
      purpose:
        'Kılavuz yüzeyler pistonu silindir ekseninde tutar. Biyelin eğimi değişirken piston yana kaçamaz.',
      links: 'Biyel, piston pimi ve silindir',
      movement: 'Doğrusal ileri–geri hareket',
    },
  ]),
)
export const engine: MechanismDefinition = {
  id: 'engine',
  name: 'V6 Motor',
  subtitle: 'Krank dönerken altı pistonun konumu nasıl değişir?',
  Scene,
  camera: [8, 5.9, 10.6],
  floor: -1.74,
  caption: (_, m) =>
    m === 'real'
      ? 'Gerçek araç verisi · r = 43,35 mm (2022) · V açısı temsili'
      : 'Tekerlekler → Krank → Pistonlar  ·  Yanma yok',
  defaults: { rpm: 1200, isolate: 0, hide: 0, opacity: 14, pistons: 0, crank: 0 },
  controls: [
    {
      key: 'rpm',
      label: 'Krank devri',
      min: 0,
      max: 3600,
      step: 50,
      unit: 'RPM',
      hint: 'Öğretici yaklaşım · Deney devri. Alttaki açı sürgüsü krankı elle tam tur çevirir.',
    },
    {
      key: 'isolate',
      label: 'Silindir izolasyonu',
      min: 0,
      max: 6,
      options: ['Tümü', '1', '2', '3', '4', '5', '6'],
    },
    { key: 'hide', label: 'Silindir duvarlarını gizle', min: 0, max: 1, toggle: true },
    { key: 'opacity', label: 'Blok opaklığı', min: 0, max: 70, unit: '%', show: (v) => !v.hide },
    { key: 'pistons', label: 'Pistonları vurgula', min: 0, max: 1, toggle: true },
    { key: 'crank', label: 'Krankı vurgula', min: 0, max: 1, toggle: true },
  ],
  presets: [
    { name: 'Altı piston', values: { isolate: 0, hide: 0, rpm: 1200, pistons: 0, crank: 0 } },
    { name: 'Üst ölü nokta', values: { isolate: 1, hide: 0 }, phase: 0, play: false },
    { name: 'Alt ölü nokta', values: { isolate: 1, hide: 0 }, phase: 180, play: false },
    { name: 'Biyel açısı', values: { isolate: 1, hide: 1 }, phase: 90, play: false },
    { name: 'Yavaş tur', values: { isolate: 0, hide: 1, rpm: 300, crank: 1 } },
  ],
  slowdown: 100,
  phaseName: 'Krank açısı',
  rpm: (v) => v.rpm,
  readings: (v, m, t, selected) => {
    const index = (v.isolate || (/^p[1-6]$/.test(selected) ? Number(selected[1]) : 1)) - 1
    const p = cylinderState(t.phase, index, m)
    const deg = Math.round(((t.phase * 180) / Math.PI) % 360)
    return [
      ['Krank', String(deg), '°'],
      ['Devir', String(v.rpm), 'RPM'],
      [
        'P' + (index + 1) + ' · AÖN’den',
        (p.strokeFraction * (m === 'real' ? 86.7 : 100)).toFixed(1),
        m === 'real' ? 'mm' : '%',
      ],
      ['Piston ' + (index + 1), p.direction],
    ]
  },
  parts: {
    ...pistons,
    rods: {
      name: 'Biyel',
      category: 'Bağlantı kolu',
      purpose: 'Sabit boylu kol, dönen krank pimi ile doğrusal kayan piston arasındaki mesafeyi korur.',
      links: 'Krank pimi ve piston pimi',
      movement: 'Düzlemde dönme ve ötelenme',
    },
    crank: {
      name: 'Krank mili ve pimleri',
      category: 'Eksantrik mekanizma',
      purpose: 'Her kaçık pim iki biyeli taşır. Pim ile ana eksen arası uzaklığın iki katı strok verir.',
      links: 'Üç çift biyel, ana yataklar ve mil',
      movement: 'Sabit eksende dönme',
    },
    shaft: {
      name: 'Aktarma mili',
      category: 'Giriş veya çıkış',
      purpose:
        'Sette tekerleklerden gelen dönüş krankı sürer. Gerçek motorda kranktan alınan hareket şanzımana gider.',
      links: 'Krank ve aktarma',
      movement: 'Krankla aynı açısal hızda dönme',
    },
    block: {
      name: 'Silindir bloğu',
      category: 'Kılavuz yüzey',
      purpose: 'Pistonun yönünü sınırlar. Saydamlık ve kesit iç hareketi görmeyi sağlar.',
      links: 'Pistonlar ve gövde',
      movement: 'Sabit',
    },
    frame: {
      name: 'Krank yatakları',
      category: 'Taşıyıcı',
      purpose: 'Milin ana eksenini silindirlerin tabanında tutar.',
      links: 'Krank, silindir blokları ve şasi',
      movement: 'Sabit',
    },
  },
  learn: {
    what: 'V6, iki üçlü silindir sırasının aynı krank milinde birleştiği düzendir. Bu deneyde üç krank piminin her biri iki biyel taşır.',
    why: 'İki sıra motoru boyuna kısaltır. Orta motor yerleşiminde koltuklarla arka aks arasındaki alan sınırlıdır.',
    how: 'Sette arka tekerlekler krankı çevirir. Sette yanma yoktur. Gerçek motorda gaz basıncı pistonu iter ve biyel eksantrik pime kuvvet uygular.',
    physics:
      'x = r cos θ + √(l² − r² sin² θ). θ, krank açısı ve pim fazının toplamından sıra açısı çıkarılarak bulunur. ÜÖN’de x = l + r, AÖN’de x = l − r. Göstergede başlangıç AÖN’dir. 90° konumunda biyel eğik olduğu için piston tam ortada olmaz.',
    difference:
      'Sette dış pimler aynı, orta pim ters yönde (adım 20). Gerçek araç verisi · 2022 Ford kılavuzunda strok 86,7 mm, dolayısıyla r = 43,35 mm. Öğretici yaklaşım · V açısı 90°, l/r ≈ 3,57 ve gerçek görünümde 120° pim aralığı temsilidir. Ateşleme sırası modellenmedi.',
    experiment:
      'Üst ölü nokta deneyini aç. Krankı 90° ve 180° konumlarına getir. 1 numaralı pistonun AÖN’ye uzaklığını karşılaştır. Ardından Altı piston ile iki sırayı izle.',
  },
  build: {
    stage: 'V6 motor ve arka gruba yerleşim',
    pages: 's. 23–26 · adım 17–25',
    steps: [
      'Üç saydam silindiri ilk sıraya tak.',
      '20. adımdaki bire bir çizimde krank pimlerinin yönünü ve altı biyeli karşılaştır.',
      'İkinci sırayı pistonlara geçir. Uç yatakları kapatıp motoru arka gruba oturt.',
    ],
    caution:
      'Biyel başları pimler üzerinde rahat dönmeli. Şeffaf blokları sıkıştırmadan önce altı pistonu hizala.',
    check:
      'Giriş milini parmakla yavaşça bir tur çevir. Bir piston takılırsa dur ve pim yönlerini kontrol et.',
  },
}
