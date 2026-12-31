import type { Catalog } from './messages'

export const steeringCopy = {
  steering: {
    en: 'Steering',
    tr: 'Direksiyon',
  },
  subtitle: {
    en: 'How does a turning pinion steer both wheels?',
    tr: 'Pinyonun dönüşü iki tekeri nasıl yönlendirir?',
  },
  initialPinionAngle: {
    en: 'Initial pinion angle',
    tr: 'İlk pinyon açısı',
  },
  inputHint: {
    en: 'Negative steers right and positive steers left. Press Play to sweep both ways.',
    tr: 'Eksi sağa, artı sola döndürür. Oynat ile iki yönü tara.',
  },
  setByRadius: {
    en: 'Set by radius',
    tr: 'Yarıçaptan ayarla',
  },
  radiusHint: {
    en: 'This slider covers 5–60 m. The angle control also allows radii outside this range. The calculated radius appears below the model.',
    tr: 'Öğretici yaklaşım · Bu sürgü 5–60 m arasında seçim yapar. Açıyla bu aralığın dışına çıkabilirsin. Hesaplanan yarıçap modelin altında gösterilir.',
  },
  wheelHeadings: {
    en: 'Wheel headings',
    tr: 'Teker doğrultuları',
  },
  idealAckermann: {
    en: 'Ideal Ackermann',
    tr: 'İdeal Ackermann',
  },
  ackHint: {
    en: 'Dashed green lines show ideal headings. The actual tie-rod dimensions are unknown.',
    tr: 'Öğretici yaklaşım · Yeşil kesikli çizgiler ideal yönleri gösterir. Gerçek rot ölçüleri bilinmiyor.',
  },
  straight: {
    en: 'Straight',
    tr: 'Düz',
  },
  left: {
    en: 'Left',
    tr: 'Sol',
  },
  right: {
    en: 'Right',
    tr: 'Sağ',
  },
  smallAngle: {
    en: 'Small angle',
    tr: 'Küçük açı',
  },
  largeAngle: {
    en: 'Large angle',
    tr: 'Büyük açı',
  },
  compareAngles: {
    en: 'Compare angles',
    tr: 'Açıları karşılaştır',
  },
  phaseName: {
    en: 'Sweep phase',
    tr: 'Tarama fazı',
  },
  leftAngle: {
    en: 'Left angle',
    tr: 'Sol açı',
  },
  rack: {
    en: 'Rack',
    tr: 'Kremayer',
  },
  units: {
    en: 'units',
    tr: 'br',
  },
  rightAngle: {
    en: 'Right angle',
    tr: 'Sağ açı',
  },
  radius: {
    en: 'Radius',
    tr: 'Yarıçap',
  },
  steeringInputAndShaft: {
    en: 'Steering input and shaft',
    tr: 'Kumanda ve mil',
  },
  input: {
    en: 'Input',
    tr: 'Giriş',
  },
  inputPurpose: {
    en: 'The roof gear controls the set and the steering wheel controls the car. The single-axis shaft and ratio are illustrative.',
    tr: 'Sette tavan dişlisi, araçta simit kumanda verir. Milin tek eksene indirgenmiş şekli ve oranı temsilidir.',
  },
  inputLinks: {
    en: 'Pinion',
    tr: 'Pinyon',
  },
  inputMovement: {
    en: 'Rotation about a vertical axis',
    tr: 'Düşey eksen etrafında dönme',
  },
  gear: {
    en: 'Gear',
    tr: 'Dişli',
  },
  pinionPurpose: {
    en: 'Converts rotation to linear travel at the pitch line.',
    tr: 'Dönüşü dişlerin hatve çizgisinde doğrusal ilerlemeye çevirir.',
  },
  pinionLinks: {
    en: 'Shaft and rack',
    tr: 'Mil ve kremayer',
  },
  pinionMovement: {
    en: 'Rotates through the same angle as the shaft',
    tr: 'Mil ile eş açılı dönme',
  },
  linearGear: {
    en: 'Linear gear',
    tr: 'Doğrusal dişli',
  },
  rackPurpose: {
    en: 'The toothed rack pushes one tie rod while pulling the other.',
    tr: 'Dişli çubuk bir yandaki rotu iterken diğerini çeker.',
  },
  rackLinks: {
    en: 'Pinion, guide and two tie rods',
    tr: 'Pinyon, kılavuz ve iki rot',
  },
  rackMovement: {
    en: 'Lateral translation',
    tr: 'Yatay öteleme',
  },
  tieRods: {
    en: 'Tie rods',
    tr: 'Rot kolları',
  },
  linkage: {
    en: 'Linkage',
    tr: 'Bağlantı',
  },
  tiePurpose: {
    en: 'Transmit rack movement to the hub steering arms. The distance between each rod’s ends stays constant.',
    tr: 'Kremayerden aldığı hareketi doğrudan poryanın yön koluna aktarır. Uçlar arasındaki uzaklık sabit kalır.',
  },
  tieLinks: {
    en: 'Rack, joint and steering arm',
    tr: 'Kremayer, mafsal ve yön kolu',
  },
  tieMovement: {
    en: 'Swing between two moving pivots',
    tr: 'İki hareketli mafsal arasında salınım',
  },
  hubAndSteeringArm: {
    en: 'Hub and steering arm',
    tr: 'Porya ve yön kolu',
  },
  joint: {
    en: 'Joint',
    tr: 'Mafsal',
  },
  hubPurpose: {
    en: 'Converts tie-rod force into a turning moment through a lever arm.',
    tr: 'Rotun itişini kaldıraç kolu üzerinden dönme momentine çevirir.',
  },
  hubLinks: {
    en: 'Tie rod, kingpin and wheel',
    tr: 'Rot, dik pim ve teker',
  },
  hubMovement: {
    en: 'Rotation about the kingpin',
    tr: 'Düşey pim çevresinde dönme',
  },
  frontWheels: {
    en: 'Front wheels',
    tr: 'Ön tekerler',
  },
  output: {
    en: 'Output',
    tr: 'Çıkış',
  },
  wheelPurpose: {
    en: 'Determine heading. The inner wheel must follow a smaller arc.',
    tr: 'Yol doğrultusunu belirler. İç tekerin izlemesi gereken yay daha küçüktür.',
  },
  wheelLinks: {
    en: 'Hub and road',
    tr: 'Porya ve zemin',
  },
  wheelMovement: {
    en: 'Steer with the hubs',
    tr: 'Poryayla birlikte yönelme',
  },
  chassisMount: {
    en: 'Chassis mount',
    tr: 'Şasi bağlantısı',
  },
  support: {
    en: 'Support',
    tr: 'Taşıyıcı',
  },
  basePurpose: {
    en: 'Holds both pivot centres and the rack guide in place.',
    tr: 'İki dönme merkezini ve kremayer kanalını sabit tutar.',
  },
  baseLinks: {
    en: 'Kingpins and rack',
    tr: 'Dik pimler ve kremayer',
  },
  baseMovement: {
    en: 'Fixed',
    tr: 'Sabit',
  },
  what: {
    en: 'Steering converts the driver’s input into front-wheel heading angles.',
    tr: 'Direksiyon, sürücünün dönüş isteğini ön tekerleklerin yön açısına çevirir.',
  },
  why: {
    en: 'The inside and outside wheels follow different radii in a turn. Appropriate steering angles reduce lateral tyre scrub.',
    tr: 'Virajda iç ve dış teker farklı yarıçaplarda döner. Uygun yön açıları lastiğin yana sürüklenmesini azaltır.',
  },
  how: {
    en: 'The pinion slides the rack sideways. Each tie rod’s outer end stays a fixed distance from both the kingpin and inner joint. The intersection of these two circles determines wheel angle.',
    tr: 'Dişli mil kremayeri yana kaydırır. Her rotun dış ucu, hem dik pim hem de iç mafsal çevresinde sabit uzaklık koşulunu sağlamalıdır. İki çemberin kesişimi teker açısını verir.',
  },
  physics: {
    en: 'x = rφ. Pinion angle φ is in radians and the illustrative pitch radius r is 0.44 scene units. The turning radius estimate divides the 2.71 m wheelbase by the tangent of the average wheel angle.',
    tr: 'x = rφ. Pinyon açısı φ radyan, temsili hatve yarıçapı r = 0,44 sahne birimidir. Temsili dönüş yarıçapı, 2,71 m dingil aralığının ortalama teker açısının tanjantına bölümüyle bulunur.',
  },
  difference: {
    en: 'The roof gear steers the set. The cockpit steering wheel has no link to the front wheels. Ford’s 2017 specifications list hydraulic assistance and a 14.8:1 ratio. The model measures input directly at the pinion. Ideal Ackermann lines in engineering mode use a 1.694 m track width.',
    tr: 'Sette üst dişli çalışır. Kokpit simidinin ön tekerlere bağlantısı yoktur. Ford’un 2017 föyünde hidrolik destek ve 14,8:1 oran yer alır. Model giriş açısını doğrudan pinyonda ölçer. Gerçek moddaki ideal Ackermann çizgileri 1,694 m iz genişliğiyle hesaplanır.',
  },
  experiment: {
    en: 'Find the inside wheel in Large angle. Choose Compare angles to sweep the steering. In engineering mode, compare the dashed green lines with the wheel headings to see how closely two fixed tie rods can approximate ideal steering across the sweep.',
    tr: 'Büyük açı deneyinde iç tekeri bul. Sonra “Açıları karşılaştır” ile tarama yap. Gerçek moddaki kesikli yeşil çizgilerin teker yönlerinden sapması, iki sabit rotla ideal dönüşü her açıda elde etmenin zorluğunu gösterir.',
  },
  stage: {
    en: 'Front axle and steering',
    tr: 'Ön aks ve yönlendirme',
  },
  pages: {
    en: 'pp. 80–83 · steps 108–114',
    tr: 's. 80–83 · adım 108–114',
  },
  step1: {
    en: 'In step 108, attach the tie rods to the rack ends and place the assembly in the front support.',
    tr: '108. adımda iki rotu kremayer uçlarına tak ve ön taşıyıcıya yerleştir.',
  },
  step2: {
    en: 'In step 110, fit the red shaft and gears in the illustrated order.',
    tr: '110. adımda kırmızı mili ve dişlileri görseldeki sırayla oturt.',
  },
  step3: {
    en: 'Centre the rack before closing the guide. The cockpit steering wheel is fitted later, in step 176.',
    tr: 'Kılavuzu kapatmadan önce kremayeri ortala. Kokpit simidi daha sonra 176. adımda takılır.',
  },
  caution: {
    en: 'The rod ends and pins should move freely. If a rod catches under the gear, realign it gently.',
    tr: 'Rot uçları ve pimler serbest hareket etmeli. Dişlinin altında sıkışan rotu zorlamadan yeniden hizala.',
  },
  check: {
    en: 'Support the front and gently turn the input both ways. Both wheels should steer together and sit parallel when centred.',
    tr: 'Önü destekleyip kumandayı hafifçe iki yöne çevir. İki teker aynı yöne bakmalı ve orta konumda paralel olmalı.',
  },
  steeringWheel: {
    en: 'Steering wheel',
    tr: 'Direksiyon simidi',
  },
  roofGear: {
    en: 'Roof gear',
    tr: 'Tavan dişlisi',
  },
  tieRod: {
    en: 'Tie rod',
    tr: 'Rot kolu',
  },
  hub: {
    en: 'Hub',
    tr: 'Porya',
  },
} satisfies Catalog
