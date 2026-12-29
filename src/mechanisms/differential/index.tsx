import type { MechanismDefinition, Mode, Values } from '../../core/types'
import { Scene } from './Scene'
import { adjust, speeds } from './model'

function Diagram({ values: v, mode }: { values: Values; mode: Mode }) {
  const turn = v.turn - 1
  const special = Math.abs(v.split) >= Math.abs(2 * speeds(v, mode).carrier) && v.split !== 0
  const bend = turn * Math.min(69, 18 + 126 / v.radius)
  return (
    <div className="route">
      <svg viewBox="0 0 110 66" width="108" fill="none">
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M${55 + s * 13} 62 q0 -34 ${-bend * 0.56} -49`} stroke="#384351" strokeWidth="24" />
          </g>
        ))}
        {[-1, 1].map((s) => (
          <g key={s}>
            <path
              d={`M${55 + s * 14} 62 q0 -34 ${-bend * 0.56} ${-49 - 5 * s * turn}`}
              stroke={s < 0 ? '#49d0ff' : '#ff9f47'}
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <rect
              x={51 + s * 14}
              y={44}
              width="8"
              height="16"
              rx="2"
              fill="#1a2029"
              stroke={s < 0 ? '#49d0ff' : '#ff9f47'}
            />
          </g>
        ))}
        <path d="M46 52h18" stroke="#a1aec0" strokeWidth="3" />
      </svg>
      <span>
        {special
          ? 'Tezgâh deneyi'
          : turn === 0
            ? 'Düz yol'
            : (turn === 1 ? 'Sol' : 'Sağ') + ' · ' + v.radius.toLocaleString('tr-TR') + ' m'}
      </span>
    </div>
  )
}
export const differential: MechanismDefinition = {
  id: 'differential',
  name: 'Diferansiyel',
  subtitle: 'Arka tekerlekler virajda neden farklı hızlarda döner?',
  camera: [7, 7.7, 13.2],
  floor: -1.71,
  Scene,
  Diagram,
  initialPreset: 'Hafif viraj',
  caption: (v, m) =>
    m === 'technic'
      ? 'Giriş · Teker ortalaması → Pinyon  ·  28 / 20'
      : 'Giriş · Pinyon → Tekerler  ·  3,667 (2017) · ' + (v.lsd ? 'Sınırlı kayma' : 'Açık ilke'),
  modeChange: (v, m) => (v.rpm === 0 ? v : adjust(v, 'mode', m)),
  defaults: { rpm: 100, split: 40, turn: 2, radius: 4.2, shell: 9, highlight: 0, lsd: 0 },
  controls: [
    { key: 'rpm', label: 'Giriş devri', min: -200, max: 200, unit: 'RPM' },
    { key: 'split', label: 'Tekerlek hız farkı', min: -400, max: 400, unit: 'RPM' },
    { key: 'turn', label: 'Viraj yönü', min: 0, max: 2, options: ['Sağ', 'Düz', 'Sol'] },
    {
      key: 'radius',
      label: 'Temsili yarıçap',
      min: 1,
      max: 60,
      step: 0.1,
      unit: 'm',
      show: (v) => v.turn !== 1,
    },
    { key: 'shell', label: 'Muhafaza opaklığı', min: 0, max: 100, unit: '%' },
    { key: 'highlight', label: 'Dişlileri vurgula', min: 0, max: 1, toggle: true },
    {
      key: 'lsd',
      label: 'Sınırlı kayma katmanı',
      min: 0,
      max: 1,
      toggle: true,
      show: (_, m) => m === 'real',
      hint: 'Turuncu yüzeyler hız farkına karşı koyan temsili sürtünme çiftini gösterir. GT’nin iç yapısı ve kilitleme miktarı modellenmedi.',
    },
  ],
  presets: [
    { name: 'Düz yol', values: { rpm: 100, split: 0, turn: 1 } },
    { name: 'Hafif viraj', values: { rpm: 100, split: 40, turn: 2, radius: 4.2 }, mode: 'technic' },
    { name: 'Hafif viraj', values: { rpm: 110, split: 12, turn: 2, radius: 4.2 }, mode: 'real' },
    { name: 'Keskin viraj', values: { rpm: 100, split: 110, turn: 2, radius: 1.5 }, mode: 'technic' },
    { name: 'Keskin viraj', values: { rpm: 110, split: 33, turn: 2, radius: 1.5 }, mode: 'real' },
    { name: 'Tek teker sabit', values: { rpm: 100, split: 200, turn: 2 }, mode: 'technic' },
    { name: 'Tek teker sabit', values: { rpm: 110, split: 60, turn: 2 }, mode: 'real' },
    { name: 'Taşıyıcı sabit', values: { rpm: 0, split: 150, turn: 2 } },
  ],
  slowdown: 24,
  phaseName: 'Taşıyıcı açısı',
  adjust,
  rpm: (v, m) => speeds(v, m).carrier,
  auxRpm: (v) => v.split / 2,
  readings: (v, m) => {
    const s = speeds(v, m)
    return [
      ['Sol teker', s.left.toFixed(1).replace('.0', ''), 'RPM'],
      ['Taşıyıcı', s.carrier.toFixed(1).replace('.0', ''), 'RPM'],
      ['Sağ teker', s.right.toFixed(1).replace('.0', ''), 'RPM'],
      ['Pinyon', s.pinion.toFixed(1).replace('.0', ''), 'RPM'],
    ]
  },
  parts: {
    left: {
      name: 'Sol tekerlek',
      category: 'Giriş / çıkış',
      purpose: 'Sola dönüşte içte kalır ve daha kısa yol alır.',
      links: 'Sol göbek, yarım aks',
      movement: 'Kendi ekseninde dönüş · ωc − δ',
    },
    right: {
      name: 'Sağ tekerlek',
      category: 'Giriş / çıkış',
      purpose: 'Sola dönüşte dışta kalır ve daha uzun yol alır.',
      links: 'Sağ göbek, yarım aks',
      movement: 'Kendi ekseninde dönüş · ωc + δ',
    },
    axle: {
      name: 'Yarım aks',
      category: 'İletim',
      purpose: 'Her tekerleğin dönüşünü kendi yan dişlisine bağlar.',
      links: 'Göbek, yan dişli',
      movement: 'Tekerle aynı hızda döner.',
    },
    carrier: {
      name: 'Taşıyıcı',
      category: 'Dönen kafes',
      purpose: 'Uydu dişlisini taşır. Hızı iki teker hızının aritmetik ortalamasıdır.',
      links: 'Ayna, uydu pimi',
      movement: 'Aks çevresinde dönüş',
    },
    side: {
      name: 'Yan dişliler',
      category: 'Konik dişli çifti',
      purpose: 'İki aksın bağımsız hızlarını uydu üzerinden bağlar.',
      links: 'Yarım akslar, uydu',
      movement: 'Taşıyıcıya göre eşit ve ters dönüş',
    },
    spider: {
      name: 'Uydu dişlisi',
      category: 'Konik dişli',
      purpose: 'İki teker hızı farklıysa pimi üzerinde dönerek farkı dengeler. Sette bir tanedir.',
      links: 'Yan dişliler ve taşıyıcı',
      movement: 'Kafesle taşınır ve kendi pimi çevresinde döner.',
    },
    ring: {
      name: 'Ayna dişlisi',
      category: 'Son aktarım',
      purpose: 'Sette 28 dişli çember kafesle tek parça döner.',
      links: 'Pinyon, taşıyıcı',
      movement: 'Taşıyıcıyla eş hızda dönüş',
    },
    pinion: {
      name: 'Pinyon',
      category: 'Son aktarım',
      purpose: 'Dönüş eksenini 90° değiştirir. Sette 20 dişli pinyon aynadan 1,4 kat hızlı döner.',
      links: 'Ayna dişlisi, krank tarafı',
      movement: 'Boyuna mil ekseninde dönüş',
    },
    housing: {
      name: 'Muhafaza kesiti',
      category: 'Öğretici yaklaşım',
      purpose: 'Taşıyıcı ile sabit dış desteği ayırt etmek için saydam bir kesit.',
      links: 'Yataklar, çerçeve',
      movement: 'Sabit',
    },
    frame: {
      name: 'Taşıyıcı çerçeve',
      category: 'Destek',
      purpose: 'Aksların hizasını korur. Göbeklere giden mafsallar Aktarma bölümünde gösterilir.',
      links: 'Aks yatakları ve şasi',
      movement: 'Sabit',
    },
    lsd: {
      name: 'Sınırlı kayma örneği',
      category: 'Öğretici yaklaşım',
      purpose:
        'İki çıkış arasındaki hız farkına direnç üzerinden tork aktarımını açıklar. Sayısal kilit modeli yoktur.',
      links: 'Kafes ve yan dişli',
      movement: 'Bağıl kayma',
      mode: 'real',
    },
  },
  learn: {
    what: 'Açık diferansiyel iki tekeri aynı taşıyıcıya bağlarken farklı devirlere izin verir.',
    why: 'Virajda dış teker daha büyük bir yay çizer. İki tekeri tek mile sabitlemek lastiklerden birini sürüklerdi.',
    how: 'Düz gidişte uydu kafesle taşınır. Bir yanı yavaşlatınca kendi pimi üzerinde dönerek diğer yanı hızlandırır.',
    physics:
      'ωc = (ωL + ωR) / 2. Fark 2δ = ωR − ωL. İdeal açık sistemde iki yana iletilen tork eşittir. Güç P = Tω olduğundan güçler değişebilir. Viraj hesabında iz genişliği temsili 1,66 m.',
    difference:
      'Technic’te girdi tekerlerin ortalamasıdır. Ayna 28, pinyon 20 diştir. Gerçek modda girdi pinyon, ωc = ωp / 3,667 (Ford 2017). Temsili 44/12 diş çifti bu yuvarlanmış oranı verir, diş adetleri GT ölçümü değildir. Açık sistemin kinematiği temel alınır. GT sınırlı kaymalıdır. Sürtünme, hız farkına direnerek daha çok tutunan tarafa tork aktarılmasına yardım eder.',
    experiment:
      'Tek teker sabit deneyinde diğer tekerin taşıyıcının iki katına çıkışını izle. Taşıyıcı sabitken akslar birbirine ters döner. Bu iki deney normal bir yol virajını temsil etmez.',
  },
  build: {
    stage: 'Arka aks ve diferansiyel',
    pages: 's. 16–19 · adım 1–11',
    steps: [
      'Dikdörtgen çerçeveyi ve yan yatakları hazırla.',
      '7. adımda önce küçük uyduyu pimine yerleştir. İki yan dişliyi karşılıklı oturt.',
      'Dıştan mil yuvalarını ve ardından göbekleri bağla.',
    ],
    caution: 'Aynanın yönünü 7. adımın kesitiyle karşılaştır. Yan dişli yerinden oynarsa mili zorlama.',
    check:
      'Çerçeveyi destekle. Kafesi hafifçe tutarken bir göbeği yavaşça çevir. Karşı göbek ters yönde dönmeli.',
  },
}
