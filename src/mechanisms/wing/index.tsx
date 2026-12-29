import type { MechanismDefinition } from '../../core/types'
import { mechanism, realPose } from './model'
import { Scene } from './Scene'

export const wing: MechanismDefinition = {
  id: 'wing',
  name: 'Arka kanat',
  subtitle: 'Kokpitteki kırmızı kol kanadı nasıl kaldırır?',
  camera: [8.5, 4.1, 11.75],
  floor: -1.69,
  Scene,
  slowdown: 1,
  rpm: () => 10,
  phaseName: 'Kanat çevrimi',
  defaults: { position: 50, angle: 30, speed: 200, flow: 1, cycle: 1 },
  controls: [
    {
      key: 'position',
      label: 'Başlangıç kol konumu',
      min: 0,
      max: 100,
      unit: '%',
      manual: true,
      show: (_, m) => m === 'technic',
      hint: '%100 konumunda kol geriye yatmış, kanat kalkmıştır.',
    },
    {
      key: 'angle',
      label: 'Temsili kanat açısı',
      min: 0,
      max: 60,
      unit: '°',
      manual: true,
      show: (_, m) => m === 'real',
      hint: '0° V-Max örneği, 60° temsili hava freni. Gerçek eşik açıları modellenmedi.',
    },
    {
      key: 'speed',
      label: 'Temsili araç hızı',
      min: 0,
      max: 340,
      step: 5,
      unit: 'km/sa',
      show: (_, m) => m === 'real',
    },
    { key: 'flow', label: 'Hava akışı', min: 0, max: 1, toggle: true, show: (_, m) => m === 'real' },
    {
      key: 'cycle',
      label: 'Kanadı otomatik hareket ettir',
      min: 0,
      max: 1,
      toggle: true,
      manual: true,
      show: (_, m) => m === 'real',
      hint: 'Kapalıyken yalnızca hava akışı ilerler. Renkli okların boyu göreli kuvveti gösterir. CFD hesabı yapılmaz.',
    },
  ],
  adjust: (v, key) => {
    if (key === 'angle') return { ...v, position: (v.angle / 60) * 100, cycle: 0 }
    if (key === 'position') return { ...v, angle: v.position * 0.6 }
    return v
  },
  presets: [
    { name: 'Kapalı', values: { position: 0, angle: 0, cycle: 0 }, play: false },
    { name: 'Açık', values: { position: 100, angle: 60 }, play: false, mode: 'technic' },
    { name: 'Açık', values: { position: 35, angle: 21, cycle: 0 }, mode: 'real' },
    { name: 'Kol çevrimi', values: { position: 0, angle: 0, cycle: 1 }, mode: 'technic' },
    { name: 'V-Max', values: { position: 0, angle: 0, speed: 200, cycle: 0, flow: 1 }, mode: 'real' },
    { name: 'Hava freni', values: { position: 100, angle: 60, cycle: 0, flow: 1 }, mode: 'real' },
    { name: 'Düşük hız', values: { speed: 100, position: 35, angle: 21, cycle: 0, flow: 1 }, mode: 'real' },
    { name: 'Yüksek hız', values: { speed: 200, position: 35, angle: 21, cycle: 0, flow: 1 }, mode: 'real' },
  ],
  readings: (v, m, t) => {
    if (m === 'technic') {
      const p = mechanism(v.position, t.phase)
      return [
        ['Kol', String(Math.round(p.fraction * 100)), '%'],
        [
          'Kaldırma',
          String(
            Math.round(((p.dy - mechanism(0, 0).dy) / (mechanism(100, 0).dy - mechanism(0, 0).dy)) * 100),
          ),
          '%',
        ],
      ]
    }
    const p = realPose(v, t.phase)
    return [
      ['Hız', String(v.speed), 'km/sa'],
      ['Açı', p.angle.toFixed(1), '°'],
      p.dragN === null
        ? ['Direnç indeksi', p.dragIndex.toFixed(2)]
        : ['Direnç · 2017', (p.dragN / 1000).toFixed(2), 'kN'],
      ['Basma indeksi', p.downIndex.toFixed(2)],
    ]
  },
  parts: {
    lever: {
      name: 'Kırmızı kol',
      mode: 'technic',
      category: 'Girdi',
      purpose: 'El hareketini yatay kola iletir. Üst ucu geriye doğru it.',
      links: 'Sabit dönme mili, bağlantı kolu',
      movement: 'Sınırlı dönme',
    },
    rod: {
      name: 'Bağlantı kolu',
      mode: 'technic',
      category: 'Aktarım',
      purpose: 'İki eş krankın pimleri arasında kuvvet taşır.',
      links: 'Kırmızı kol ve arka krank',
      movement: 'Boyu sabit öteleme',
    },
    rocker: {
      name: 'Kaldırma kolları',
      mode: 'technic',
      category: 'Çıkış',
      purpose: 'Krankın dönüşüyle panelin iki yanını birlikte kaldırır.',
      links: 'Enine mil, kanat, bağlantı kolu',
      movement: 'Sabit pim çevresinde dönme',
    },
    blade: {
      name: 'Arka kanat',
      category: 'Hareketli yüzey',
      purpose:
        'Sette yükselen paneldir. Gerçek araçta akışı saptırarak basma ve direnç kuvvetlerini değiştirir.',
      links: 'Taşıyıcı kollar veya aktüatör mafsalları',
      movement: 'Kaldırma, gerçek modda açı değişimi',
    },
    base: {
      name: 'Arka çerçeve',
      category: 'Taşıyıcı',
      purpose: 'Kumanda mekanizmasına sabit dayanak sağlar.',
      links: 'Şasi ve mafsal yatakları',
      movement: 'Sabit',
    },
    actuator: {
      name: 'Aktüatör',
      mode: 'real',
      category: 'Öğretici yaklaşım',
      purpose: 'Temsili teleskopik kollar yüzeyi yükseltir. Mafsallar açısını değiştirir.',
      links: 'Arka çerçeve ve kanat',
      movement: 'Gövde içinde doğrusal hareket',
    },
    flow: {
      name: 'Akış izleri',
      mode: 'real',
      category: 'Öğretici yaklaşım',
      purpose: 'Araca göre havanın önden arkaya ilerleyişini anlatır. Hesaplanmış akış alanı yoktur.',
      links: 'Kanat yüzeyi',
      movement: 'Hızla orantılı izleyiciler',
    },
    forces: {
      name: 'Kuvvet okları',
      mode: 'real',
      category: 'Öğretici yaklaşım',
      purpose:
        'Turuncu ok geriye doğru direnci, camgöbeği ok aşağı basmayı gösterir. Her eksen ayrı normalize edilir.',
      links: 'Araç ve hava akışı',
      movement: 'Hızın karesiyle ölçeklenen vektörler',
    },
  },
  learn: {
    what: 'Hareketli arka kanat, aracın arkasında hava akışını yönlendirir. Sette kırmızı kolun konumunu görürsün.',
    why: 'Yüksek hızda basma kuvveti lastiklerin taşıdığı düşey yükü artırabilir. Fazladan hava direnci ise hızı korumak için daha fazla güç gerektirir.',
    how: 'Temsili dört çubukta eş kollar aynı açıda döner. Kolun üstünü geriye doğru itince arka mil döner ve kanat yükselir. Gerçek modda temsili aktüatör kaldırma ve eğimi yönetir.',
    physics:
      'F = ½ ρ v² A C. Hız m/s, hava yoğunluğu 1,225 kg/m³ varsayıldı. Yalnızca kapalı V-Max için Ford 2017 verileriyle Cd = 0,388 ve A = 1,779 m² kullanılır. 200 km/sa hızda bütün aracın direnci yaklaşık 1,30 kN olur.',
    difference:
      '2022 kılavuzunda alçak, yüksek ve hava freni konumları var. Açık konumun direnci ve tüm basma değerleri boyutsuz, öğretici indekslerdir. 200 km/sa hızda kapalı direnç indeksi 1’dir. Basma ölçeği bağımsızdır. CFD yapılmaz.',
    experiment:
      'Gerçek modda Düşük hız ve Yüksek hız arasında geçiş yap. Açı sabitken hız iki katına çıkar, her iki indeks dört kat olur. Sonra hava freninde turuncu oku izle.',
  },
  build: {
    stage: 'Kokpit kumandası ve kanat',
    pages: 's. 57–61, 92–94, 266–270',
    steps: [
      '76–80. adımlarda uzun milin bağlantılarını kontrol et.',
      '127–132. adımlarda kırmızı uçlu kolu orta bağlantıya yerleştir.',
      '447. adımda kanat altındaki rotu ekle. 454 ve 455’te kanadı arkaya oturtup alt bağlantısını tamamla.',
    ],
    caution:
      'Mafsalların serbestliğini koru. Çizimdeki delik yönlerini kılavuzla karşılaştır. Buradaki kol boyları ve dört çubuk düzeni temsilidir.',
    check:
      'Kanada yük vermeden kırmızı kolu geriye doğru hafifçe it. İki yan birlikte yükselmiyorsa dur ve alt rotu yeniden kontrol et.',
  },
}
