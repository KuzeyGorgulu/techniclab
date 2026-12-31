import type { Catalog } from './messages'

export const suspensionCopy = {
  suspension: {
    en: 'Suspension',
    tr: 'Süspansiyon',
  },
  subtitle: {
    en: 'How can one wheel rise independently of the other three?',
    tr: 'Bir teker yükseldiğinde diğer üçü nasıl bağımsız kalır?',
  },
  dynamicCaption: {
    en: 'Teaching model · 250 kg per corner · ',
    tr: 'Öğretici yaklaşım · 250 kg / köşe · ',
  },
  damped: {
    en: 'Damped',
    tr: 'Sönümlü',
  },
  undamped: {
    en: 'Undamped',
    tr: 'Sönümsüz',
  },
  springCaption: {
    en: 'Teaching model · Equivalent wheel spring',
    tr: 'Öğretici yaklaşım · Eşdeğer teker yayı',
  },
  singleWheel: {
    en: 'Single wheel',
    tr: 'Tek teker',
  },
  position: {
    en: 'Position',
    tr: 'Konum',
  },
  bumpLoad: {
    en: 'Bump / load',
    tr: 'Tümsek / yük',
  },
  input: {
    en: 'Input',
    tr: 'Girdi',
  },
  height: {
    en: ' height',
    tr: ' yüksekliği',
  },
  excitation: {
    en: 'Excitation',
    tr: 'Uyarım',
  },
  bump: {
    en: 'Bump',
    tr: 'Tümsek',
  },
  staticLoad: {
    en: 'Static load',
    tr: 'Statik yük',
  },
  activeWheel: {
    en: 'Active wheel',
    tr: 'Etkin teker',
  },
  bothFronts: {
    en: 'Both fronts',
    tr: 'İki ön',
  },
  roadHeight: {
    en: 'Road height',
    tr: 'Yol yüksekliği',
  },
  heightHint: {
    en: 'Regular bumps with the chassis held fixed. The wheel moves relative to the chassis.',
    tr: 'Düzenli tümsekler · Şasi sabit tutulur. Teker şasiye göre hareket eder.',
  },
  loadPerWheel: {
    en: 'Load per wheel',
    tr: 'Teker başına yük',
  },
  equivalentSpringRate: {
    en: 'Equivalent spring rate',
    tr: 'Eşdeğer yay sertliği',
  },
  dampingCoefficient: {
    en: 'Damping coefficient',
    tr: 'Sönüm katsayısı',
  },
  compareFrontSprings: {
    en: 'Compare front springs',
    tr: 'İki ön yayı karşılaştır',
  },
  frontRightSpringRate: {
    en: 'Front right spring rate',
    tr: 'Sağ ön sertliği',
  },
  bothFrontWheels: {
    en: 'Both front wheels',
    tr: 'İki ön teker',
  },
  unequalHeights: {
    en: 'Unequal heights',
    tr: 'Farklı yükseklik',
  },
  compareSprings: {
    en: 'Compare springs',
    tr: 'Yayları karşılaştır',
  },
  phaseName: {
    en: 'Load cycle',
    tr: 'Yük çevrimi',
  },
  frontLeft: {
    en: 'Front left',
    tr: 'Sol ön',
  },
  leftSpring: {
    en: 'Left spring',
    tr: 'Sol yay',
  },
  frontRight: {
    en: 'Front right',
    tr: 'Sağ ön',
  },
  rightSpring: {
    en: 'Right spring',
    tr: 'Sağ yay',
  },
  springForce: {
    en: 'Spring force',
    tr: 'Yay kuvveti',
  },
  energy: {
    en: 'Energy',
    tr: 'Enerji',
  },
  upperAndLowerControlArms: {
    en: 'Upper and lower control arms',
    tr: 'Üst ve alt salıncak',
  },
  guide: {
    en: 'Guide',
    tr: 'Kılavuz',
  },
  armsPurpose: {
    en: 'Fixed-length arms guide the hub along an arc. In engineering mode the shorter upper arm also changes wheel camber.',
    tr: 'Sabit uzunluklu kollar göbeğin yay çizmesini sağlar. Gerçek modelde kısa üst kol tekerin yatış açısını da değiştirir.',
  },
  armsLinks: {
    en: 'Chassis, pins and hub',
    tr: 'Şasi, pimler, porya',
  },
  armsMovement: {
    en: 'Rotation about the chassis pivot',
    tr: 'Şasi mafsalı çevresinde dönme',
  },
  coilSpring: {
    en: 'Coil spring',
    tr: 'Helezon yay',
  },
  energyStorage: {
    en: 'Energy storage',
    tr: 'Enerji deposu',
  },
  springPurpose: {
    en: 'Compresses under load and returns its stored energy when unloaded. In engineering mode the inboard damper represents energy dissipation.',
    tr: 'Yük altında sıkışır, yük kalktığında depoladığı enerjiyi geri verir. Gerçek modda içteki damper enerji kaybını temsil eder.',
  },
  springLinks: {
    en: 'Lower arm and upper mount in the set, rocker in engineering mode',
    tr: 'Sette alt kol ve üst yatak, gerçek modda külbütör',
  },
  springMovement: {
    en: 'Axial change in length',
    tr: 'Eksenel boy değişimi',
  },
  chassisMount: {
    en: 'Chassis mount',
    tr: 'Şasi bağlantısı',
  },
  fixedReference: {
    en: 'Fixed reference',
    tr: 'Sabit referans',
  },
  mountPurpose: {
    en: 'Transfers spring and control-arm forces into the main structure.',
    tr: 'Yay ve salıncak kuvvetlerini ana yapıya aktarır.',
  },
  mountLinks: {
    en: 'Pins, spring and beams',
    tr: 'Pimler, yay ve kirişler',
  },
  mountMovement: {
    en: 'Fixed in this view',
    tr: 'Gösterimde sabit',
  },
  hubAndUpright: {
    en: 'Hub and upright',
    tr: 'Porya ve dikme',
  },
  support: {
    en: 'Support',
    tr: 'Taşıyıcı',
  },
  hubPurpose: {
    en: 'Connect the wheel to the upper and lower joints.',
    tr: 'Tekerle üst ve alt mafsallar arasında bağlantı kurar.',
  },
  hubLinks: {
    en: 'Control arms and wheel',
    tr: 'Salıncaklar ve teker',
  },
  hubMovement: {
    en: 'Translation and camber change',
    tr: 'Öteleme ve yatma',
  },
  wheels: {
    en: 'Wheels',
    tr: 'Tekerlekler',
  },
  roadContact: {
    en: 'Road contact',
    tr: 'Yol teması',
  },
  wheelPurpose: {
    en: 'Each corner loads its own spring. The layout provides clearance for steering at the front and drive shafts at the rear.',
    tr: 'Her köşe kendi yayına yük bindirir. Önde yönlendirme, arkada tahrik için yer ayrılır.',
  },
  wheelLinks: {
    en: 'Hub and road',
    tr: 'Porya ve zemin',
  },
  wheelMovement: {
    en: 'Vertical and lateral travel relative to the chassis',
    tr: 'Şasiye göre düşey ve yanal hareket',
  },
  testPlatform: {
    en: 'Test platform',
    tr: 'Deney tablası',
  },
  teachingModel: {
    en: 'Teaching model',
    tr: 'Öğretici yaklaşım',
  },
  roadPurpose: {
    en: 'Shows local road height beneath the tyre relative to the chassis. The orange strip marks the selected input.',
    tr: 'Lastiğin altındaki yerel yol seviyesini şasiye göre gösterir. Turuncu şerit seçili girdiyi belirtir.',
  },
  roadLinks: {
    en: 'Wheel',
    tr: 'Tekerlek',
  },
  roadMovement: {
    en: 'Vertical excitation',
    tr: 'Düşey uyarım',
  },
  pushrod: {
    en: 'Pushrod',
    tr: 'İtme çubuğu',
  },
  linkage: {
    en: 'Linkage',
    tr: 'Bağlantı',
  },
  pushrodPurpose: {
    en: 'Transfers lower-arm motion to the inboard rocker.',
    tr: 'Alt kolun hareketini içteki külbütöre iletir.',
  },
  pushrodLinks: {
    en: 'Lower control arm and rocker',
    tr: 'Alt salıncak ve külbütör',
  },
  pushrodMovement: {
    en: 'Fixed length with pivoting ends',
    tr: 'Uçları mafsallı, uzunluğu sabit',
  },
  rocker: {
    en: 'Rocker',
    tr: 'Külbütör',
  },
  lever: {
    en: 'Lever',
    tr: 'Kaldıraç',
  },
  rockerPurpose: {
    en: 'Redirects pushrod motion to load the horizontal spring.',
    tr: 'İtme çubuğunun hareket yönünü değiştirip yatay yayı yükler.',
  },
  rockerLinks: {
    en: 'Pushrod, torsion bar and spring',
    tr: 'İtme çubuğu, burulma çubuğu ve yay',
  },
  rockerMovement: {
    en: 'Rotation about a fixed axis',
    tr: 'Sabit eksen çevresinde dönüş',
  },
  torsionBar: {
    en: 'Torsion bar',
    tr: 'Burulma çubuğu',
  },
  springElement: {
    en: 'Spring element',
    tr: 'Yay elemanı',
  },
  torsionPurpose: {
    en: 'The rocker end turns while the chassis end stays fixed. The orange trace shows twist decreasing towards the fixed end. The bar stores energy and contributes to the equivalent spring rate.',
    tr: 'Külbütör tarafı dönerken şasi ucu sabit kalır. Turuncu izin giderek azalan dönüşü çubuğun burulmasını gösterir. Çubuk enerji depolar ve etkisi eşdeğer sertliğe dahildir.',
  },
  torsionLinks: {
    en: 'Rocker and chassis',
    tr: 'Külbütör ve şasi',
  },
  torsionMovement: {
    en: 'Twist about the longitudinal axis',
    tr: 'Boyuna eksen etrafında burulma',
  },
  what: {
    en: 'With independent suspension, raising one wheel does not force the wheel on the other side of the axle to rise by the same amount.',
    tr: 'Bağımsız süspansiyonda tek bir tekerin yükselmesi aynı akstaki diğer tekeri aynı miktarda kaldırmaya zorlamaz.',
  },
  why: {
    en: 'Independent travel helps maintain road contact. The front wheels must steer while the moving rear drive shafts must continue to turn.',
    tr: 'Yolla teması korumaya yardım eder. Ön teker yön değiştirirken arka tekerde hareketli aks da dönmeye devam edebilmelidir.',
  },
  how: {
    en: 'The set’s front springs stand more upright than its rear springs. In engineering mode a pushrod turns the rocker. The torsion bar and inboard spring work together. Readouts refer to the equivalent spring at the wheel.',
    tr: 'Sette öndeki yaylar daha dik, arkadakiler eğiktir. Gerçek modda itme çubuğu külbütörü döndürür. Burulma çubuğu ve iç yay birlikte çalışır. Okumalar tekerdeki eşdeğer yaya aittir.',
  },
  physics: {
    en: 'Static compression q = F/k. Spring force is kq and energy is ½kq². Over a bump, road displacement is y, body displacement is x and q = y − x. Negative q indicates extension. The model solves m·x″ + c·(x′ − y′) + k·(x − y) = 0 in 1/240 s steps, with one smooth bump per second and periodic initial conditions.',
    tr: 'Statik sıkışma q = F/k. Yay kuvveti kq, enerji ½kq². Tümsekte yol y, gövde x, q = y − x. Negatif q açılmadır. m·x″ + c·(x′ − y′) + k·(x − y) = 0 denklemi 1/240 s adımla çözülür. Saniyede bir düzgün tümsek ve periyodik başlangıç kullanılır.',
  },
  difference: {
    en: 'The set has no hydraulic damping. The 2017 GT uses adjustable DSSV dampers. Only engineering mode includes linear damping here. Four independent quarter-car calculations omit body roll. Mass and spring rates are illustrative.',
    tr: 'Sette hidrolik sönüm yoktur. 2017 GT’de ayarlanabilir DSSV amortisörler bulunur. Burada yalnız gerçek modda doğrusal sönüm var. Dört bağımsız çeyrek araç hesabı gövdenin yatmasını içermez. Kütle ve sertlikler temsilidir.',
  },
  experiment: {
    en: 'Compare the springs on the same road. How does a stiffer spring change wheel travel relative to the chassis? In Position, hold height fixed and increase the rate. Force and energy now increase. Play cycles the position or static load down to zero and back.',
    tr: 'Yayları karşılaştır. Aynı yolda sert yayla tekerin şasiye göre hareketi nasıl değişti? Konumda yüksekliği sabitleyip sertliği artır. Bu kez kuvvet ve enerji artar. Oynat düğmesi konumu veya statik yükü sıfıra kadar azaltıp geri getirir.',
  },
  stage: {
    en: 'Front and rear suspension',
    tr: 'Ön ve arka süspansiyon',
  },
  pages: {
    en: 'pp. 18–19, 42, 84–89',
    tr: 's. 18–19, 42, 84–89',
  },
  step1: {
    en: 'In steps 8–11, place the rear hubs between the beams.',
    tr: '8–11. adımlarda arka göbekleri kirişler arasına yerleştir.',
  },
  step2: {
    en: 'In steps 61–62, check the lower mounts of the inclined springs.',
    tr: '61–62. adımlarda eğik yayların alt bağlantılarını kontrol et.',
  },
  step3: {
    en: 'In steps 115–124, fit the front assembly’s left and right arms with the pins facing as illustrated.',
    tr: '115–124. adımlarda ön gruptaki sağ ve sol kolları pim yönlerine göre tak.',
  },
  caution: {
    en: 'Leave clearance between the moving arm and the adjacent beam. Check that the shaft moves freely inside the joint.',
    tr: 'Hareketli kolu komşu kirişe sıktırma. Aksın mafsal içinde serbestçe hareket ettiğini kontrol et.',
  },
  check: {
    en: 'Support the chassis from below. Gently push one wheel up and release it. The spring should extend and the opposite wheel should remain free.',
    tr: 'Şasiyi alttan destekle. Bir tekeri hafifçe yukarı itip bırak. Yay geri açılmalı ve karşı teker serbest kalmalı.',
  },
  inboardSpring: {
    en: 'Inboard spring',
    tr: 'İç yay',
  },
  frontSpring: {
    en: 'Front spring',
    tr: 'Ön yay',
  },
  controlArm: {
    en: 'Control arm',
    tr: 'Salıncak',
  },
  rearSpring: {
    en: 'Rear spring',
    tr: 'Arka yay',
  },
  rearWheel: {
    en: 'Rear wheel',
    tr: 'Arka teker',
  },
  rearLeft: {
    en: 'Rear left',
    tr: 'Sol arka',
  },
  rearRight: {
    en: 'Rear right',
    tr: 'Sağ arka',
  },
} satisfies Catalog
