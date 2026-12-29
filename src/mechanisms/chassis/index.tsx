import type { MechanismDefinition } from '../../core/types'
import { Scene } from './Scene'
import { assembly } from './model'

export const chassis: MechanismDefinition = {
  id: 'chassis',
  name: 'Şasi',
  subtitle: 'Ön ve arka modüller yükü merkeze nasıl iletir?',
  camera: [8.4, 9.6, 14.4],
  floor: -1.04,
  Scene,
  slowdown: 1,
  rpm: () => 10,
  phaseName: 'Montaj çevrimi',
  defaults: { zone: 0, join: 100, lift: 0, opacity: 11, structure: 0, loads: 0 },
  controls: [
    {
      key: 'zone',
      label: 'Bölgeyi ayır',
      min: 0,
      max: 3,
      options: ['Tümü', 'Ön', 'Merkez', 'Arka'],
      manual: true,
    },
    {
      key: 'join',
      label: 'Başlangıç birleşimi',
      min: 0,
      max: 100,
      unit: '%',
      manual: true,
      show: (v) => !v.zone,
      hint: 'Oynat ile sökme ve birleştirme çevrimini izle.',
    },
    {
      key: 'lift',
      label: 'V6’yı yuvasından kaldır',
      min: 0,
      max: 100,
      unit: '%',
      manual: true,
      show: (v) => v.zone === 0 || v.zone === 3,
      hint: 'Öğretici kesit. Motor kaldırıldığında bağlantıları ayrılır.',
    },
    { key: 'opacity', label: 'Gövde opaklığı', min: 0, max: 100, unit: '%' },
    { key: 'structure', label: 'Taşıyıcıları vurgula', min: 0, max: 1, toggle: true },
    {
      key: 'loads',
      label: 'Yük yollarını izle',
      min: 0,
      max: 1,
      toggle: true,
      manual: true,
      show: (v) => !v.zone,
      hint: 'Oynat ile turuncu yolları izle. Oklar yön gösterir. Sayısal gerilme hesabı yapılmaz.',
    },
  ],
  adjust: (v, key) => {
    if (key === 'join' || key === 'zone') return { ...v, loads: 0 }
    if (key === 'loads' && v.loads) return { ...v, join: 100 }
    return v
  },
  presets: [
    { name: 'Birleştir', values: { zone: 0, join: 0, loads: 0, structure: 0, lift: 0, opacity: 0 } },
    {
      name: 'Motor yerleşimi',
      values: { zone: 3, join: 100, lift: 67, loads: 0, opacity: 0, structure: 0 },
      play: false,
    },
    { name: 'Yük yolu', values: { zone: 0, join: 100, lift: 0, loads: 1, opacity: 0, structure: 0 } },
    {
      name: 'Taşıyıcı iskelet',
      values: { zone: 0, join: 100, lift: 0, structure: 1, opacity: 0, loads: 0 },
      play: false,
    },
  ],
  readings: (v, m, t) => {
    const state = assembly(v, t.phase)
    return [
      ['Bölge', ['Tümü', 'Ön', 'Merkez', 'Arka'][v.zone]],
      ['Birleşim', v.zone ? '—' : String(Math.round(100 * state.joined)), v.zone ? '' : '%'],
      ['V6', v.zone === 1 || v.zone === 2 ? '—' : v.lift ? 'Ayrık' : 'Yerinde'],
    ]
  },
  parts: {
    front: {
      name: 'Ön modül',
      category: 'Taşıyıcı yapı',
      purpose: 'Ön süspansiyon ve yönlendirme elemanlarının dayanaklarını aynı düzene bağlar.',
      links: 'Ön salıncaklar, direksiyon ve merkez yapı',
      movement: 'Montajda doğrusal yaklaşma',
    },
    rear: {
      name: 'Arka modül',
      category: 'Taşıyıcı yapı',
      purpose: 'Motor ve diferansiyelin eksenlerini ilişkilendirir. Arka süspansiyona dayanak olur.',
      links: 'V6, diferansiyel, süspansiyon ve merkez yapı',
      movement: 'Montajda doğrusal yaklaşma',
    },
    center: {
      name: 'Merkez yapı',
      category: 'Yük taşıma',
      purpose: 'İki aks grubunu bağlar. Birbirinden uzak taşıyıcılar eğilme yüklerini paylaşır.',
      links: 'Ön ve arka modüller, kokpit',
      movement: 'Sabit referans',
    },
    seats: {
      name: 'Kokpit',
      category: 'Yerleşim',
      purpose: 'Yolcuların hacmini belirler. Motorun aksın önünde kaplayabileceği alanı sınırlar.',
      links: 'Merkez yapı, arka motor bölmesi',
      movement: 'Sabit',
    },
    pins: {
      name: 'Birleşim bağlantıları',
      category: 'Öğretici yaklaşım',
      purpose:
        'Ek yerindeki bağlar iki modülün birbirine göre kaymasını azaltır. Gösterim sadeleştirilmiştir.',
      links: 'Yan kirişler ve alt yapılar',
      movement: 'Montaj sırasında kilitlenme',
    },
    engine: {
      name: 'Ortada konumlu V6',
      category: 'Yerleşim',
      purpose: 'Koltuklar ile arka aks arasındaki hacmi doldurur. Aks grubuna yakınlık aktarımı kısa tutar.',
      links: 'Krank çıkışı, arka iskelet',
      movement: 'Yuva incelemesi için temsili kaldırma',
    },
    drive: {
      name: 'Arka aktarma',
      category: 'İletim',
      purpose: 'Krank ile arka tekerlekler arasındaki kısa aktarım hattını gösterir.',
      links: 'Motor ve arka göbekler',
      movement: 'Bu yerleşim görünümünde sabit',
    },
    steer: {
      name: 'Ön yönlendirme',
      category: 'Yerleşim',
      purpose: 'Ön göbekleri kremayerin iki ucuna bağlar. Dönüş için açıklık gerekir.',
      links: 'Rotlar ve ön tekerlekler',
      movement: 'Bu yerleşim görünümünde sabit',
    },
    wheels: {
      name: 'Tekerlekler',
      category: 'Zemin teması',
      purpose: 'Yol yüklerini göbeğe ve oradan süspansiyon bağlantılarına iletir.',
      links: 'Salıncak, göbek ve arka yarım akslar',
      movement: 'Modülle birlikte hareket',
    },
    suspension: {
      name: 'Süspansiyon bağlantıları',
      category: 'Yük aktarımı',
      purpose: 'Salıncakları ve yayları taşıyıcı yapıdaki sabit noktalara bağlar.',
      links: 'Göbekler ve ön veya arka iskelet',
      movement: 'Bu yerleşim görünümünde sabit',
    },
    body: {
      name: 'Gövde kesiti',
      category: 'Öğretici yaklaşım',
      purpose: 'Taşıyıcıların çevresindeki kabuk için gerekli hacmi gösterir.',
      links: 'Merkez yapı ve aks grupları',
      movement: 'Patlatmada ayrılır',
    },
    load: {
      name: 'Yük yolları',
      category: 'Öğretici yaklaşım',
      purpose:
        'Bir tekerden giren kuvvetin çerçeveye ulaşabileceği örnek yolları gösterir. Boyut ve renk gerilme miktarı göstermez.',
      links: 'Göbek, salıncak, kiriş ve ekler',
      movement: 'Yönü anlatan ışıklı izler',
    },
  },
  learn: {
    what: 'Şasi, aksların, motorun ve kabinin taşıyıcı temelidir. Modülerlik, bu grupların ayrı kurulup belirli bağlantılarda birleşmesini sağlar.',
    why: 'Rijitlik, yük altında şekil değiştirmeye karşı dirençtir. Esnek bir bağlantı, tekerleklerin yönünü ve dişlilerin hizasını bozabilir.',
    how: 'Yoldaki bir kuvvet göbekten salıncaklara, onların dayanaklarından kirişlere iletilir. Ekle çevrili kapalı bir çerçeve, tek bir pimden daha fazla hareket yönünü kısıtlar.',
    physics:
      'Akslar arasındaki ağırlık eğilme momenti oluşturur. Çapraz tekerleklerin farklı yükleri gövdeyi burmaya çalışır. Turuncu çizgiler temsili yük yollarıdır. Sonlu elemanlar analizi (FEA) yapılmaz.',
    difference:
      'Sette delikli kiriş ve pimler kullanılır. Gerçek GT’nin karbon fiber monokoku kabini taşır. Çelik koruma kafesi ile alüminyum alt yapılar farklı görevler üstlenir. Görsel yerleşim öğreticidir.',
    experiment:
      'Motor yerleşiminde V6’yı aşağı indir. Koltuk, aks ve motor arasındaki sınırlı alanı incele. Bu hacim paylaşımı araç yerleşim tasarımının (packaging) temelidir.',
  },
  build: {
    stage: 'Ön ve arka grubun birleştirilmesi',
    pages: 's. 43, 91, 94, 271',
    steps: [
      '63. adımda arka üst çerçeveyi hazırla. Ön modülü ayrı kur.',
      '126. adımda iki grubu orta hat boyunca hizala. Ortadaki mil ve pimin oturduğunu denetle.',
      'Bağlantıları tamamladıktan sonra 132. adımdaki orta kolun boşluğunu kontrol et. Tekerlekler 456. adımda takılır.',
    ],
    caution:
      'İlk birleşim henüz tam rijit değildir. Modeli bir ucundan kaldırma. Simülasyondaki ek parçaları montaj şeması olarak kullanma.',
    check:
      'İki modülü düz zeminde destekle. Bağlantılar pekişince direksiyon girişini ve arka göbekleri ayrı ayrı, hafifçe çevir. Sıkışma hissedersen dur.',
  },
}
