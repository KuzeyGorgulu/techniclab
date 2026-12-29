import type { MechanismDefinition } from '../../core/types'
import { radians } from '../../core/motion'
import { atPhase, steeringState, sync } from './model'
import { Scene } from './Scene'

export const steering: MechanismDefinition = {
  id: 'steering',
  name: 'Direksiyon',
  subtitle: 'Pinyonun dönüşü iki tekeri nasıl yönlendirir?',
  camera: [3.2, 9.25, 12.8],
  floor: -1.55,
  Scene,
  defaults: { input: 42, radius: steeringState(42).radius!, guides: 1, ack: 1 },
  controls: [
    {
      key: 'input',
      min: -85,
      max: 85,
      step: 0.1,
      label: 'İlk pinyon açısı',
      unit: '°',
      manual: true,
      hint: 'Eksi sağa, artı sola döndürür. Oynat ile iki yönü tara.',
    },
    {
      key: 'radius',
      min: 5,
      max: 60,
      step: 0.1,
      label: 'Yarıçaptan ayarla',
      unit: 'm',
      manual: true,
      hint: 'Öğretici yaklaşım · Bu sürgü 5–60 m arasında seçim yapar. Açıyla bu aralığın dışına çıkabilirsin. Hesaplanan yarıçap modelin altında gösterilir.',
    },
    { key: 'guides', min: 0, max: 1, label: 'Teker doğrultuları', toggle: true },
    {
      key: 'ack',
      min: 0,
      max: 1,
      label: 'İdeal Ackermann',
      toggle: true,
      show: (_, m) => m === 'real',
      hint: 'Öğretici yaklaşım · Yeşil kesikli çizgiler ideal yönleri gösterir. Gerçek rot ölçüleri bilinmiyor.',
    },
  ],
  presets: [
    { name: 'Düz', values: { input: 0, radius: 60 }, play: false },
    { name: 'Sol', values: { input: 65, radius: steeringState(65).radius! }, play: false },
    { name: 'Sağ', values: { input: -65, radius: steeringState(-65).radius! }, play: false },
    { name: 'Küçük açı', values: { input: 18, radius: steeringState(18).radius! }, play: false },
    { name: 'Büyük açı', values: { input: 85, radius: 5 }, play: false },
    { name: 'Açıları karşılaştır', values: { input: 0, radius: 60, guides: 1, ack: 1 }, phase: 45 },
  ],
  phaseName: 'Tarama fazı',
  adjust: sync,
  slowdown: 1,
  rpm: () => 10,
  readings: (v, _, t) => {
    const { left, right, radius, slide } = atPhase(v, t.phase)
    const deg = (a: number) => (Math.abs(a) < 1e-8 ? '0' : (a / radians).toFixed(1))
    return [
      ['Sol açı', deg(left.angle), '°'],
      ['Kremayer', Math.abs(slide) < 1e-8 ? '0' : slide.toFixed(2), 'br'],
      ['Sağ açı', deg(right.angle), '°'],
      ['Yarıçap', radius === null ? '∞' : radius.toFixed(1), 'm'],
    ]
  },
  parts: {
    input: {
      name: 'Kumanda ve mil',
      category: 'Giriş',
      purpose:
        'Sette tavan dişlisi, araçta simit kumanda verir. Milin tek eksene indirgenmiş şekli ve oranı temsilidir.',
      links: 'Pinyon',
      movement: 'Düşey eksen etrafında dönme',
    },
    pinion: {
      name: 'Pinyon',
      category: 'Dişli',
      purpose: 'Dönüşü dişlerin hatve çizgisinde doğrusal ilerlemeye çevirir.',
      links: 'Mil ve kremayer',
      movement: 'Mil ile eş açılı dönme',
    },
    rack: {
      name: 'Kremayer',
      category: 'Doğrusal dişli',
      purpose: 'Dişli çubuk bir yandaki rotu iterken diğerini çeker.',
      links: 'Pinyon, kılavuz ve iki rot',
      movement: 'Yatay öteleme',
    },
    tie: {
      name: 'Rot kolları',
      category: 'Bağlantı',
      purpose:
        'Kremayerden aldığı hareketi doğrudan poryanın yön koluna aktarır. Uçlar arasındaki uzaklık sabit kalır.',
      links: 'Kremayer, mafsal ve yön kolu',
      movement: 'İki hareketli mafsal arasında salınım',
    },
    hub: {
      name: 'Porya ve yön kolu',
      category: 'Mafsal',
      purpose: 'Rotun itişini kaldıraç kolu üzerinden dönme momentine çevirir.',
      links: 'Rot, dik pim ve teker',
      movement: 'Düşey pim çevresinde dönme',
    },
    wheel: {
      name: 'Ön tekerler',
      category: 'Çıkış',
      purpose: 'Yol doğrultusunu belirler. İç tekerin izlemesi gereken yay daha küçüktür.',
      links: 'Porya ve zemin',
      movement: 'Poryayla birlikte yönelme',
    },
    base: {
      name: 'Şasi bağlantısı',
      category: 'Taşıyıcı',
      purpose: 'İki dönme merkezini ve kremayer kanalını sabit tutar.',
      links: 'Dik pimler ve kremayer',
      movement: 'Sabit',
    },
  },
  learn: {
    what: 'Direksiyon, sürücünün dönüş isteğini ön tekerleklerin yön açısına çevirir.',
    why: 'Virajda iç ve dış teker farklı yarıçaplarda döner. Uygun yön açıları lastiğin yana sürüklenmesini azaltır.',
    how: 'Dişli mil kremayeri yana kaydırır. Her rotun dış ucu, hem dik pim hem de iç mafsal çevresinde sabit uzaklık koşulunu sağlamalıdır. İki çemberin kesişimi teker açısını verir.',
    physics:
      'x = rφ. Pinyon açısı φ radyan, temsili hatve yarıçapı r = 0,44 sahne birimidir. Temsili dönüş yarıçapı, 2,71 m dingil aralığının ortalama teker açısının tanjantına bölümüyle bulunur.',
    difference:
      'Sette üst dişli çalışır. Kokpit simidinin ön tekerlere bağlantısı yoktur. Ford’un 2017 föyünde hidrolik destek ve 14,8:1 oran yer alır. Model giriş açısını doğrudan pinyonda ölçer. Gerçek moddaki ideal Ackermann çizgileri 1,694 m iz genişliğiyle hesaplanır.',
    experiment:
      'Büyük açı deneyinde iç tekeri bul. Sonra “Açıları karşılaştır” ile tarama yap. Gerçek moddaki kesikli yeşil çizgilerin teker yönlerinden sapması, iki sabit rotla ideal dönüşü her açıda elde etmenin zorluğunu gösterir.',
  },
  build: {
    stage: 'Ön aks ve yönlendirme',
    pages: 's. 80–83 · adım 108–114',
    steps: [
      '108. adımda iki rotu kremayer uçlarına tak ve ön taşıyıcıya yerleştir.',
      '110. adımda kırmızı mili ve dişlileri görseldeki sırayla oturt.',
      'Kılavuzu kapatmadan önce kremayeri ortala. Kokpit simidi daha sonra 176. adımda takılır.',
    ],
    caution:
      'Rot uçları ve pimler serbest hareket etmeli. Dişlinin altında sıkışan rotu zorlamadan yeniden hizala.',
    check:
      'Önü destekleyip kumandayı hafifçe iki yöne çevir. İki teker aynı yöne bakmalı ve orta konumda paralel olmalı.',
  },
}
