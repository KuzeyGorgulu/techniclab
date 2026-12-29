import type { MechanismDefinition, Values } from '../../core/types'
import { compression, corners, hooke, stiffness, wheelNames } from './model'
import { Scene } from './Scene'

const bump = { source: 1, loadMode: 0, wheel: 0, height: 72, compare: 0, k: 22 }
export const suspension: MechanismDefinition = {
  id: 'suspension',
  name: 'Süspansiyon',
  subtitle: 'Bir teker yükseldiğinde diğer üçü nasıl bağımsız kalır?',
  camera: [7.1, 10.8, 14.1],
  floor: -1.94,
  Scene,
  defaults: { ...bump, fl: 32, fr: 0, rl: 22, rr: 0, load: 750, damping: 1650, second: 44 },
  caption: (v, m) =>
    v.source && !v.loadMode
      ? 'Öğretici yaklaşım · 250 kg / köşe · ' + (m === 'real' ? 'Sönümlü' : 'Sönümsüz')
      : 'Öğretici yaklaşım · Eşdeğer teker yayı',
  initialPreset: 'Tek teker',
  controls: [
    { key: 'source', min: 0, max: 1, options: ['Konum', 'Tümsek / yük'], label: 'Girdi', manual: true },
    ...corners.map((key, i) => ({
      key,
      label: wheelNames[i] + ' yüksekliği',
      min: 0,
      max: 50,
      unit: 'mm',
      manual: true,
      show: (v: Values) => !v.source,
    })),
    {
      key: 'loadMode',
      min: 0,
      max: 1,
      label: 'Uyarım',
      options: ['Tümsek', 'Statik yük'],
      manual: true,
      show: (v) => !!v.source,
    },
    {
      key: 'wheel',
      min: 0,
      max: 4,
      label: 'Etkin teker',
      options: [...wheelNames, 'İki ön'],
      show: (v) => !!v.source,
    },
    {
      key: 'height',
      min: 0,
      max: 80,
      label: 'Yol yüksekliği',
      unit: 'mm',
      show: (v) => !!v.source && !v.loadMode,
      hint: 'Düzenli tümsekler · Şasi sabit tutulur. Teker şasiye göre hareket eder.',
    },
    {
      key: 'load',
      min: 0,
      max: 1000,
      label: 'Teker başına yük',
      unit: 'N',
      step: 10,
      manual: true,
      show: (v) => !!v.source && !!v.loadMode,
    },
    { key: 'k', label: 'Eşdeğer yay sertliği', min: 20, max: 48, unit: 'N/mm' },
    {
      key: 'damping',
      min: 0,
      max: 3000,
      step: 50,
      label: 'Sönüm katsayısı',
      unit: 'N·s/m',
      show: (v, m) => m === 'real' && !!v.source && !v.loadMode,
    },
    {
      key: 'compare',
      min: 0,
      max: 1,
      toggle: true,
      label: 'İki ön yayı karşılaştır',
      show: (v) => !!v.source && v.wheel === 4,
    },
    {
      key: 'second',
      min: 20,
      max: 48,
      label: 'Sağ ön sertliği',
      unit: 'N/mm',
      show: (v) => !!v.source && v.wheel === 4 && !!v.compare,
    },
  ],
  adjust: (v, key) => {
    const index = corners.indexOf(key)
    if (index >= 0) v.wheel = index
    if (!v.source || v.wheel !== 4) v.compare = 0
    return v
  },
  presets: [
    { name: 'Tek teker', values: bump },
    { name: 'İki ön teker', values: { ...bump, wheel: 4 } },
    {
      name: 'Farklı yükseklik',
      values: { source: 0, fl: 48, fr: 5, rl: 32, rr: 12, wheel: 0, compare: 0 },
      play: false,
    },
    { name: 'Yayları karşılaştır', values: { ...bump, wheel: 4, compare: 1, k: 20, second: 48 } },
    { name: 'Statik yük', values: { ...bump, wheel: 4, loadMode: 1, load: 800, k: 20 }, play: false },
  ],
  phaseName: 'Yük çevrimi',
  slowdown: 3,
  rpm: () => 60,
  readings: (v, m, t) => {
    const i = v.wheel === 4 ? 0 : v.wheel
    const mm = compression(v, m, t.phase, i),
      k = stiffness(v, i),
      { force, energy } = hooke(k, mm)
    if (v.compare && v.wheel === 4) {
      const right = compression(v, m, t.phase, 1)
      return [
        ['Sol ön', mm.toFixed(1), 'mm'],
        ['Sol yay', k.toString(), 'N/mm'],
        ['Sağ ön', right.toFixed(1), 'mm'],
        ['Sağ yay', v.second.toString(), 'N/mm'],
      ]
    }
    return [
      [wheelNames[i], mm.toFixed(1), 'mm'],
      ['Yay kuvveti', force.toFixed(0), 'N'],
      ['Enerji', energy.toFixed(2), 'J'],
    ]
  },
  parts: {
    arms: {
      name: 'Üst ve alt salıncak',
      category: 'Kılavuz',
      purpose:
        'Sabit uzunluklu kollar göbeğin yay çizmesini sağlar. Gerçek modelde kısa üst kol tekerin yatış açısını da değiştirir.',
      links: 'Şasi, pimler, porya',
      movement: 'Şasi mafsalı çevresinde dönme',
    },
    spring: {
      name: 'Helezon yay',
      category: 'Enerji deposu',
      purpose:
        'Yük altında sıkışır, yük kalktığında depoladığı enerjiyi geri verir. Gerçek modda içteki damper enerji kaybını temsil eder.',
      links: 'Sette alt kol ve üst yatak, gerçek modda külbütör',
      movement: 'Eksenel boy değişimi',
    },
    mount: {
      name: 'Şasi bağlantısı',
      category: 'Sabit referans',
      purpose: 'Yay ve salıncak kuvvetlerini ana yapıya aktarır.',
      links: 'Pimler, yay ve kirişler',
      movement: 'Gösterimde sabit',
    },
    hub: {
      name: 'Porya ve dikme',
      category: 'Taşıyıcı',
      purpose: 'Tekerle üst ve alt mafsallar arasında bağlantı kurar.',
      links: 'Salıncaklar ve teker',
      movement: 'Öteleme ve yatma',
    },
    wheel: {
      name: 'Tekerlekler',
      category: 'Yol teması',
      purpose: 'Her köşe kendi yayına yük bindirir. Önde yönlendirme, arkada tahrik için yer ayrılır.',
      links: 'Porya ve zemin',
      movement: 'Şasiye göre düşey ve yanal hareket',
    },
    road: {
      name: 'Deney tablası',
      category: 'Öğretici yaklaşım',
      purpose:
        'Lastiğin altındaki yerel yol seviyesini şasiye göre gösterir. Turuncu şerit seçili girdiyi belirtir.',
      links: 'Tekerlek',
      movement: 'Düşey uyarım',
    },
    pushrod: {
      name: 'İtme çubuğu',
      mode: 'real',
      category: 'Bağlantı',
      purpose: 'Alt kolun hareketini içteki külbütöre iletir.',
      links: 'Alt salıncak ve külbütör',
      movement: 'Uçları mafsallı, uzunluğu sabit',
    },
    rocker: {
      name: 'Külbütör',
      mode: 'real',
      category: 'Kaldıraç',
      purpose: 'İtme çubuğunun hareket yönünü değiştirip yatay yayı yükler.',
      links: 'İtme çubuğu, burulma çubuğu ve yay',
      movement: 'Sabit eksen çevresinde dönüş',
    },
    torsion: {
      name: 'Burulma çubuğu',
      mode: 'real',
      category: 'Yay elemanı',
      purpose:
        'Külbütör tarafı dönerken şasi ucu sabit kalır. Turuncu izin giderek azalan dönüşü çubuğun burulmasını gösterir. Çubuk enerji depolar ve etkisi eşdeğer sertliğe dahildir.',
      links: 'Külbütör ve şasi',
      movement: 'Boyuna eksen etrafında burulma',
    },
  },
  learn: {
    what: 'Bağımsız süspansiyonda tek bir tekerin yükselmesi aynı akstaki diğer tekeri aynı miktarda kaldırmaya zorlamaz.',
    why: 'Yolla teması korumaya yardım eder. Ön teker yön değiştirirken arka tekerde hareketli aks da dönmeye devam edebilmelidir.',
    how: 'Sette öndeki yaylar daha dik, arkadakiler eğiktir. Gerçek modda itme çubuğu külbütörü döndürür. Burulma çubuğu ve iç yay birlikte çalışır. Okumalar tekerdeki eşdeğer yaya aittir.',
    physics:
      'Statik sıkışma q = F/k. Yay kuvveti kq, enerji ½kq². Tümsekte yol y, gövde x, q = y − x. Negatif q açılmadır. m·x″ + c·(x′ − y′) + k·(x − y) = 0 denklemi 1/240 s adımla çözülür. Saniyede bir düzgün tümsek ve periyodik başlangıç kullanılır.',
    difference:
      'Sette hidrolik sönüm yoktur. 2017 GT’de ayarlanabilir DSSV amortisörler bulunur. Burada yalnız gerçek modda doğrusal sönüm var. Dört bağımsız çeyrek araç hesabı gövdenin yatmasını içermez. Kütle ve sertlikler temsilidir.',
    experiment:
      'Yayları karşılaştır. Aynı yolda sert yayla tekerin şasiye göre hareketi nasıl değişti? Konumda yüksekliği sabitleyip sertliği artır. Bu kez kuvvet ve enerji artar. Oynat düğmesi konumu veya statik yükü sıfıra kadar azaltıp geri getirir.',
  },
  build: {
    stage: 'Ön ve arka süspansiyon',
    pages: 's. 18–19, 42, 84–89',
    steps: [
      '8–11. adımlarda arka göbekleri kirişler arasına yerleştir.',
      '61–62. adımlarda eğik yayların alt bağlantılarını kontrol et.',
      '115–124. adımlarda ön gruptaki sağ ve sol kolları pim yönlerine göre tak.',
    ],
    caution:
      'Hareketli kolu komşu kirişe sıktırma. Aksın mafsal içinde serbestçe hareket ettiğini kontrol et.',
    check:
      'Şasiyi alttan destekle. Bir tekeri hafifçe yukarı itip bırak. Yay geri açılmalı ve karşı teker serbest kalmalı.',
  },
}
