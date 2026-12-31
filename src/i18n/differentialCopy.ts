import type { Catalog } from './messages'

export const differentialCopy = {
  benchTest: {
    en: 'Bench test',
    tr: 'Tezgâh deneyi',
  },
  straightRoad: {
    en: 'Straight road',
    tr: 'Düz yol',
  },
  left: {
    en: 'Left',
    tr: 'Sol',
  },
  right: {
    en: 'Right',
    tr: 'Sağ',
  },
  differential: {
    en: 'Differential',
    tr: 'Diferansiyel',
  },
  subtitle: {
    en: 'Why do the rear wheels turn at different speeds in a corner?',
    tr: 'Arka tekerlekler virajda neden farklı hızlarda döner?',
  },
  gentleTurn: {
    en: 'Gentle turn',
    tr: 'Hafif viraj',
  },
  technicCaption: {
    en: 'Input · Average wheel speed → Pinion · 28 / 20',
    tr: 'Giriş · Teker ortalaması → Pinyon  ·  28 / 20',
  },
  engineeringCaption: {
    en: 'Input · Pinion → Wheels · 3.667 (2017) · ',
    tr: 'Giriş · Pinyon → Tekerler  ·  3,667 (2017) · ',
  },
  limitedSlip: {
    en: 'Limited slip',
    tr: 'Sınırlı kayma',
  },
  openDifferential: {
    en: 'Open differential',
    tr: 'Açık ilke',
  },
  inputSpeed: {
    en: 'Input speed',
    tr: 'Giriş devri',
  },
  wheelSpeedDifference: {
    en: 'Wheel speed difference',
    tr: 'Tekerlek hız farkı',
  },
  turnDirection: {
    en: 'Turn direction',
    tr: 'Viraj yönü',
  },
  straight: {
    en: 'Straight',
    tr: 'Düz',
  },
  illustrativeRadius: {
    en: 'Illustrative radius',
    tr: 'Temsili yarıçap',
  },
  housingOpacity: {
    en: 'Housing opacity',
    tr: 'Muhafaza opaklığı',
  },
  highlightGears: {
    en: 'Highlight gears',
    tr: 'Dişlileri vurgula',
  },
  limitedSlipOverlay: {
    en: 'Limited-slip overlay',
    tr: 'Sınırlı kayma katmanı',
  },
  lsdHint: {
    en: 'The orange surfaces represent a friction pair that resists the speed difference. The GT’s internal geometry and degree of locking are not modelled.',
    tr: 'Turuncu yüzeyler hız farkına karşı koyan temsili sürtünme çiftini gösterir. GT’nin iç yapısı ve kilitleme miktarı modellenmedi.',
  },
  tightTurn: {
    en: 'Tight turn',
    tr: 'Keskin viraj',
  },
  oneWheelHeld: {
    en: 'One wheel held',
    tr: 'Tek teker sabit',
  },
  carrierHeld: {
    en: 'Carrier held',
    tr: 'Taşıyıcı sabit',
  },
  phaseName: {
    en: 'Carrier angle',
    tr: 'Taşıyıcı açısı',
  },
  leftWheel: {
    en: 'Left wheel',
    tr: 'Sol teker',
  },
  carrier: {
    en: 'Carrier',
    tr: 'Taşıyıcı',
  },
  rightWheel: {
    en: 'Right wheel',
    tr: 'Sağ teker',
  },
  pinion: {
    en: 'Pinion',
    tr: 'Pinyon',
  },
  leftWheelLabel: {
    en: 'Left wheel',
    tr: 'Sol tekerlek',
  },
  inputOutput: {
    en: 'Input / output',
    tr: 'Giriş / çıkış',
  },
  leftPurpose: {
    en: 'Takes the shorter inside path in a left turn.',
    tr: 'Sola dönüşte içte kalır ve daha kısa yol alır.',
  },
  leftLinks: {
    en: 'Left hub and half-shaft',
    tr: 'Sol göbek, yarım aks',
  },
  leftMovement: {
    en: 'Rotation about its axis · ωc − δ',
    tr: 'Kendi ekseninde dönüş · ωc − δ',
  },
  rightWheelLabel: {
    en: 'Right wheel',
    tr: 'Sağ tekerlek',
  },
  rightPurpose: {
    en: 'Takes the longer outside path in a left turn.',
    tr: 'Sola dönüşte dışta kalır ve daha uzun yol alır.',
  },
  rightLinks: {
    en: 'Right hub and half-shaft',
    tr: 'Sağ göbek, yarım aks',
  },
  rightMovement: {
    en: 'Rotation about its axis · ωc + δ',
    tr: 'Kendi ekseninde dönüş · ωc + δ',
  },
  halfShaft: {
    en: 'Half-shaft',
    tr: 'Yarım aks',
  },
  transmission: {
    en: 'Transmission',
    tr: 'İletim',
  },
  axlePurpose: {
    en: 'Connects each wheel to its side gear.',
    tr: 'Her tekerleğin dönüşünü kendi yan dişlisine bağlar.',
  },
  axleLinks: {
    en: 'Hub and side gear',
    tr: 'Göbek, yan dişli',
  },
  axleMovement: {
    en: 'Turns at wheel speed.',
    tr: 'Tekerle aynı hızda döner.',
  },
  rotatingCage: {
    en: 'Rotating cage',
    tr: 'Dönen kafes',
  },
  carrierPurpose: {
    en: 'Carries the spider gear. Its speed is the arithmetic mean of the two wheel speeds.',
    tr: 'Uydu dişlisini taşır. Hızı iki teker hızının aritmetik ortalamasıdır.',
  },
  carrierLinks: {
    en: 'Ring gear and spider pin',
    tr: 'Ayna, uydu pimi',
  },
  carrierMovement: {
    en: 'Rotation about the axle',
    tr: 'Aks çevresinde dönüş',
  },
  sideGears: {
    en: 'Side gears',
    tr: 'Yan dişliler',
  },
  bevelGearPair: {
    en: 'Bevel gear pair',
    tr: 'Konik dişli çifti',
  },
  sidePurpose: {
    en: 'Couple the two independently rotating axles through the spider gear.',
    tr: 'İki aksın bağımsız hızlarını uydu üzerinden bağlar.',
  },
  sideLinks: {
    en: 'Half-shafts and spider gear',
    tr: 'Yarım akslar, uydu',
  },
  sideMovement: {
    en: 'Equal and opposite rotation relative to the carrier',
    tr: 'Taşıyıcıya göre eşit ve ters dönüş',
  },
  spiderGear: {
    en: 'Spider gear',
    tr: 'Uydu dişlisi',
  },
  bevelGear: {
    en: 'Bevel gear',
    tr: 'Konik dişli',
  },
  spiderPurpose: {
    en: 'Spins on its pin to accommodate a difference in wheel speed. The set has one spider gear.',
    tr: 'İki teker hızı farklıysa pimi üzerinde dönerek farkı dengeler. Sette bir tanedir.',
  },
  spiderLinks: {
    en: 'Side gears and carrier',
    tr: 'Yan dişliler ve taşıyıcı',
  },
  spiderMovement: {
    en: 'Orbits with the cage and spins on its own pin.',
    tr: 'Kafesle taşınır ve kendi pimi çevresinde döner.',
  },
  ringGear: {
    en: 'Ring gear',
    tr: 'Ayna dişlisi',
  },
  finalDrive: {
    en: 'Final drive',
    tr: 'Son aktarım',
  },
  ringPurpose: {
    en: 'The set’s 28-tooth ring turns as one piece with the cage.',
    tr: 'Sette 28 dişli çember kafesle tek parça döner.',
  },
  ringLinks: {
    en: 'Pinion and carrier',
    tr: 'Pinyon, taşıyıcı',
  },
  ringMovement: {
    en: 'Turns at carrier speed',
    tr: 'Taşıyıcıyla eş hızda dönüş',
  },
  pinionPurpose: {
    en: 'Changes the rotation axis by 90°. The set’s 20-tooth pinion turns 1.4 times as fast as the ring.',
    tr: 'Dönüş eksenini 90° değiştirir. Sette 20 dişli pinyon aynadan 1,4 kat hızlı döner.',
  },
  pinionLinks: {
    en: 'Ring gear and crankshaft side',
    tr: 'Ayna dişlisi, krank tarafı',
  },
  pinionMovement: {
    en: 'Rotation about the longitudinal shaft',
    tr: 'Boyuna mil ekseninde dönüş',
  },
  housingCutaway: {
    en: 'Housing cutaway',
    tr: 'Muhafaza kesiti',
  },
  teachingModel: {
    en: 'Teaching model',
    tr: 'Öğretici yaklaşım',
  },
  housingPurpose: {
    en: 'A transparent section distinguishes the rotating carrier from its fixed support.',
    tr: 'Taşıyıcı ile sabit dış desteği ayırt etmek için saydam bir kesit.',
  },
  housingLinks: {
    en: 'Bearings and frame',
    tr: 'Yataklar, çerçeve',
  },
  housingMovement: {
    en: 'Fixed',
    tr: 'Sabit',
  },
  supportFrame: {
    en: 'Support frame',
    tr: 'Taşıyıcı çerçeve',
  },
  support: {
    en: 'Support',
    tr: 'Destek',
  },
  framePurpose: {
    en: 'Keeps the axles aligned. The Drivetrain & CV experiment shows the joints leading to the hubs.',
    tr: 'Aksların hizasını korur. Göbeklere giden mafsallar Aktarma bölümünde gösterilir.',
  },
  frameLinks: {
    en: 'Axle bearings and chassis',
    tr: 'Aks yatakları ve şasi',
  },
  limitedSlipExample: {
    en: 'Limited-slip example',
    tr: 'Sınırlı kayma örneği',
  },
  lsdPurpose: {
    en: 'Shows how resistance to a difference in output speeds transfers torque. Locking is not calculated.',
    tr: 'İki çıkış arasındaki hız farkına direnç üzerinden tork aktarımını açıklar. Sayısal kilit modeli yoktur.',
  },
  lsdLinks: {
    en: 'Cage and side gear',
    tr: 'Kafes ve yan dişli',
  },
  lsdMovement: {
    en: 'Relative slip',
    tr: 'Bağıl kayma',
  },
  what: {
    en: 'An open differential connects two wheels to a common carrier while allowing them to turn at different speeds.',
    tr: 'Açık diferansiyel iki tekeri aynı taşıyıcıya bağlarken farklı devirlere izin verir.',
  },
  why: {
    en: 'The outside wheel travels a longer arc in a turn. Locking both wheels to one shaft would make one tyre scrub.',
    tr: 'Virajda dış teker daha büyük bir yay çizer. İki tekeri tek mile sabitlemek lastiklerden birini sürüklerdi.',
  },
  how: {
    en: 'Driving straight carries the spider gear around with the cage. Slowing one side makes the spider spin on its pin and speed up the other side.',
    tr: 'Düz gidişte uydu kafesle taşınır. Bir yanı yavaşlatınca kendi pimi üzerinde dönerek diğer yanı hızlandırır.',
  },
  physics: {
    en: 'ωc = (ωL + ωR) / 2. The speed difference is 2δ = ωR − ωL. An ideal open differential supplies equal torque to each side. Power can differ because P = Tω. The cornering calculation uses an illustrative track width of 1.66 m.',
    tr: 'ωc = (ωL + ωR) / 2. Fark 2δ = ωR − ωL. İdeal açık sistemde iki yana iletilen tork eşittir. Güç P = Tω olduğundan güçler değişebilir. Viraj hesabında iz genişliği temsili 1,66 m.',
  },
  difference: {
    en: 'In Technic mode the input is average wheel speed. The ring has 28 teeth and the pinion has 20. In engineering mode the pinion drives the carrier, with ωc = ωp / 3.667 (Ford, 2017). The illustrative 44/12 pair produces this rounded ratio. Its tooth counts are not measured GT values. The simulation uses open-differential kinematics. The GT has limited slip, where friction resists a speed difference and helps transfer torque towards the side with more grip.',
    tr: 'Technic’te girdi tekerlerin ortalamasıdır. Ayna 28, pinyon 20 diştir. Gerçek modda girdi pinyon, ωc = ωp / 3,667 (Ford 2017). Temsili 44/12 diş çifti bu yuvarlanmış oranı verir, diş adetleri GT ölçümü değildir. Açık sistemin kinematiği temel alınır. GT sınırlı kaymalıdır. Sürtünme, hız farkına direnerek daha çok tutunan tarafa tork aktarılmasına yardım eder.',
  },
  experiment: {
    en: 'Hold one wheel and watch the other turn at twice carrier speed. Hold the carrier and the axles turn in opposite directions. Both are bench tests rather than ordinary road turns.',
    tr: 'Tek teker sabit deneyinde diğer tekerin taşıyıcının iki katına çıkışını izle. Taşıyıcı sabitken akslar birbirine ters döner. Bu iki deney normal bir yol virajını temsil etmez.',
  },
  stage: {
    en: 'Rear axle and differential',
    tr: 'Arka aks ve diferansiyel',
  },
  pages: {
    en: 'pp. 16–19 · steps 1–11',
    tr: 's. 16–19 · adım 1–11',
  },
  step1: {
    en: 'Prepare the rectangular frame and side bearings.',
    tr: 'Dikdörtgen çerçeveyi ve yan yatakları hazırla.',
  },
  step2: {
    en: 'In step 7, place the small spider gear on its pin first. Seat the two side gears opposite one another.',
    tr: '7. adımda önce küçük uyduyu pimine yerleştir. İki yan dişliyi karşılıklı oturt.',
  },
  step3: {
    en: 'Fit the outer shaft sockets, then attach the hubs.',
    tr: 'Dıştan mil yuvalarını ve ardından göbekleri bağla.',
  },
  caution: {
    en: 'Compare the ring orientation with the cutaway in step 7. If a side gear shifts, realign it before inserting the shaft.',
    tr: 'Aynanın yönünü 7. adımın kesitiyle karşılaştır. Yan dişli yerinden oynarsa mili zorlama.',
  },
  check: {
    en: 'Support the frame. Lightly hold the cage and slowly turn one hub. The opposite hub should turn the other way.',
    tr: 'Çerçeveyi destekle. Kafesi hafifçe tutarken bir göbeği yavaşça çevir. Karşı göbek ters yönde dönmeli.',
  },
} satisfies Catalog
