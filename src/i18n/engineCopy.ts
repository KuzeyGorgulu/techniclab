import type { Catalog } from './messages'

export const engineCopy = {
  bankA: {
    en: 'Bank A',
    tr: 'A sırası',
  },
  bankB: {
    en: 'Bank B',
    tr: 'B sırası',
  },
  pistonPurpose: {
    en: 'Guide surfaces keep the piston on the cylinder axis as the connecting rod changes angle.',
    tr: 'Kılavuz yüzeyler pistonu silindir ekseninde tutar. Biyelin eğimi değişirken piston yana kaçamaz.',
  },
  pistonLinks: {
    en: 'Connecting rod, wrist pin and cylinder',
    tr: 'Biyel, piston pimi ve silindir',
  },
  pistonMovement: {
    en: 'Linear reciprocating motion',
    tr: 'Doğrusal ileri–geri hareket',
  },
  v6Engine: {
    en: 'V6 engine',
    tr: 'V6 Motor',
  },
  subtitle: {
    en: 'How do the six piston positions change as the crankshaft turns?',
    tr: 'Krank dönerken altı pistonun konumu nasıl değişir?',
  },
  engineeringCaption: {
    en: 'r = 43.35 mm (2022) · Illustrative bank angle',
    tr: 'r = 43,35 mm (2022) · V açısı temsili',
  },
  technicCaption: {
    en: 'Wheels → Crankshaft → Pistons · No combustion',
    tr: 'Tekerlekler → Krank → Pistonlar  ·  Yanma yok',
  },
  crankshaftSpeed: {
    en: 'Crankshaft speed',
    tr: 'Krank devri',
  },
  rpmHint: {
    en: 'Experiment speed. Use the angle slider below the model to turn the crankshaft through a full revolution by hand.',
    tr: 'Öğretici yaklaşım · Deney devri. Alttaki açı sürgüsü krankı elle tam tur çevirir.',
  },
  isolateCylinder: {
    en: 'Isolate cylinder',
    tr: 'Silindir izolasyonu',
  },
  all: {
    en: 'All',
    tr: 'Tümü',
  },
  hideCylinderWalls: {
    en: 'Hide cylinder walls',
    tr: 'Silindir duvarlarını gizle',
  },
  blockOpacity: {
    en: 'Block opacity',
    tr: 'Blok opaklığı',
  },
  highlightPistons: {
    en: 'Highlight pistons',
    tr: 'Pistonları vurgula',
  },
  highlightCrankshaft: {
    en: 'Highlight crankshaft',
    tr: 'Krankı vurgula',
  },
  sixPistons: {
    en: 'Six pistons',
    tr: 'Altı piston',
  },
  topDeadCentre: {
    en: 'Top dead centre',
    tr: 'Üst ölü nokta',
  },
  bottomDeadCentre: {
    en: 'Bottom dead centre',
    tr: 'Alt ölü nokta',
  },
  connectingRodAngle: {
    en: 'Connecting rod angle',
    tr: 'Biyel açısı',
  },
  slowRevolution: {
    en: 'Slow revolution',
    tr: 'Yavaş tur',
  },
  phaseName: {
    en: 'Crank angle',
    tr: 'Krank açısı',
  },
  crankshaft: {
    en: 'Crankshaft',
    tr: 'Krank',
  },
  speed: {
    en: 'Speed',
    tr: 'Devir',
  },
  fromBdc: {
    en: ' · from BDC',
    tr: ' · AÖN’den',
  },
  connectingRod: {
    en: 'Connecting rod',
    tr: 'Biyel',
  },
  linkage: {
    en: 'Linkage',
    tr: 'Bağlantı kolu',
  },
  rodsPurpose: {
    en: 'The fixed-length rod maintains the distance between the rotating crankpin and the linearly sliding piston.',
    tr: 'Sabit boylu kol, dönen krank pimi ile doğrusal kayan piston arasındaki mesafeyi korur.',
  },
  rodsLinks: {
    en: 'Crankpin and wrist pin',
    tr: 'Krank pimi ve piston pimi',
  },
  rodsMovement: {
    en: 'Rotation and translation in a plane',
    tr: 'Düzlemde dönme ve ötelenme',
  },
  crankshaftAndPins: {
    en: 'Crankshaft and pins',
    tr: 'Krank mili ve pimleri',
  },
  eccentricMechanism: {
    en: 'Eccentric mechanism',
    tr: 'Eksantrik mekanizma',
  },
  crankPurpose: {
    en: 'Each offset pin carries two rods. The stroke is twice the distance from the pin to the main axis.',
    tr: 'Her kaçık pim iki biyeli taşır. Pim ile ana eksen arası uzaklığın iki katı strok verir.',
  },
  crankLinks: {
    en: 'Three pairs of rods, main bearings and shaft',
    tr: 'Üç çift biyel, ana yataklar ve mil',
  },
  crankMovement: {
    en: 'Rotation about a fixed axis',
    tr: 'Sabit eksende dönme',
  },
  driveShaft: {
    en: 'Drive shaft',
    tr: 'Aktarma mili',
  },
  inputOrOutput: {
    en: 'Input or output',
    tr: 'Giriş veya çıkış',
  },
  shaftPurpose: {
    en: 'In the set, the wheels drive the crankshaft. In the engine, rotation passes from the crankshaft to the transmission.',
    tr: 'Sette tekerleklerden gelen dönüş krankı sürer. Gerçek motorda kranktan alınan hareket şanzımana gider.',
  },
  shaftLinks: {
    en: 'Crankshaft and drivetrain',
    tr: 'Krank ve aktarma',
  },
  shaftMovement: {
    en: 'Turns at crankshaft speed',
    tr: 'Krankla aynı açısal hızda dönme',
  },
  cylinderBlock: {
    en: 'Cylinder block',
    tr: 'Silindir bloğu',
  },
  guideSurface: {
    en: 'Guide surface',
    tr: 'Kılavuz yüzey',
  },
  blockPurpose: {
    en: 'Constrains the piston’s direction. Transparency and the cutaway reveal the internal motion.',
    tr: 'Pistonun yönünü sınırlar. Saydamlık ve kesit iç hareketi görmeyi sağlar.',
  },
  blockLinks: {
    en: 'Pistons and body',
    tr: 'Pistonlar ve gövde',
  },
  blockMovement: {
    en: 'Fixed',
    tr: 'Sabit',
  },
  crankshaftBearings: {
    en: 'Crankshaft bearings',
    tr: 'Krank yatakları',
  },
  support: {
    en: 'Support',
    tr: 'Taşıyıcı',
  },
  framePurpose: {
    en: 'Hold the main shaft axis at the base of the cylinders.',
    tr: 'Milin ana eksenini silindirlerin tabanında tutar.',
  },
  frameLinks: {
    en: 'Crankshaft, cylinder blocks and chassis',
    tr: 'Krank, silindir blokları ve şasi',
  },
  what: {
    en: 'A V6 has two banks of three cylinders sharing a crankshaft. Here, each of the three crankpins carries two connecting rods.',
    tr: 'V6, iki üçlü silindir sırasının aynı krank milinde birleştiği düzendir. Bu deneyde üç krank piminin her biri iki biyel taşır.',
  },
  why: {
    en: 'Two banks shorten the engine. A mid-engine layout has limited space between the seats and rear axle.',
    tr: 'İki sıra motoru boyuna kısaltır. Orta motor yerleşiminde koltuklarla arka aks arasındaki alan sınırlıdır.',
  },
  how: {
    en: 'The rear wheels drive the set’s crankshaft without combustion. In the real engine, gas pressure pushes the piston and the connecting rod applies force to the offset crankpin.',
    tr: 'Sette arka tekerlekler krankı çevirir. Sette yanma yoktur. Gerçek motorda gaz basıncı pistonu iter ve biyel eksantrik pime kuvvet uygular.',
  },
  physics: {
    en: 'x = r cos θ + √(l² − r² sin² θ). Add crank angle and pin phase, then subtract bank angle to obtain θ. At TDC, x = l + r. At BDC, x = l − r. The readout measures distance from BDC. At 90° the angled connecting rod puts the piston off the stroke midpoint.',
    tr: 'x = r cos θ + √(l² − r² sin² θ). θ, krank açısı ve pim fazının toplamından sıra açısı çıkarılarak bulunur. ÜÖN’de x = l + r, AÖN’de x = l − r. Göstergede başlangıç AÖN’dir. 90° konumunda biyel eğik olduğu için piston tam ortada olmaz.',
  },
  difference: {
    en: 'In the set, the outer pins point the same way and the middle pin points the opposite way (step 20). Ford’s 2022 manual gives a stroke of 86.7 mm, so r = 43.35 mm. The 90° bank angle, l/r ≈ 3.57 and engineering view’s 120° pin spacing are illustrative. The firing order is omitted.',
    tr: 'Sette dış pimler aynı, orta pim ters yönde (adım 20). Gerçek araç verisi · 2022 Ford kılavuzunda strok 86,7 mm, dolayısıyla r = 43,35 mm. Öğretici yaklaşım · V açısı 90°, l/r ≈ 3,57 ve gerçek görünümde 120° pim aralığı temsilidir. Ateşleme sırası modellenmedi.',
  },
  experiment: {
    en: 'Open Top dead centre. Set the crank to 90° and then 180°. Compare piston 1’s distance from BDC. Choose Six pistons to watch both banks together.',
    tr: 'Üst ölü nokta deneyini aç. Krankı 90° ve 180° konumlarına getir. 1 numaralı pistonun AÖN’ye uzaklığını karşılaştır. Ardından Altı piston ile iki sırayı izle.',
  },
  stage: {
    en: 'Building the V6 and fitting it in the rear assembly',
    tr: 'V6 motor ve arka gruba yerleşim',
  },
  pages: {
    en: 'pp. 23–26 · steps 17–25',
    tr: 's. 23–26 · adım 17–25',
  },
  step1: {
    en: 'Fit three transparent cylinders to the first bank.',
    tr: 'Üç saydam silindiri ilk sıraya tak.',
  },
  step2: {
    en: 'Use the full-size diagram in step 20 to check the crankpin orientations and six connecting rods.',
    tr: '20. adımdaki bire bir çizimde krank pimlerinin yönünü ve altı biyeli karşılaştır.',
  },
  step3: {
    en: 'Slide the second bank over the pistons. Close the end bearings and seat the engine in the rear assembly.',
    tr: 'İkinci sırayı pistonlara geçir. Uç yatakları kapatıp motoru arka gruba oturt.',
  },
  caution: {
    en: 'The rod ends should turn freely on the pins. Align all six pistons before pressing the clear blocks together.',
    tr: 'Biyel başları pimler üzerinde rahat dönmeli. Şeffaf blokları sıkıştırmadan önce altı pistonu hizala.',
  },
  check: {
    en: 'Slowly turn the input shaft one revolution by hand. If a piston binds, stop and check the pin orientations.',
    tr: 'Giriş milini parmakla yavaşça bir tur çevir. Bir piston takılırsa dur ve pim yönlerini kontrol et.',
  },
  cylinderCutaway: {
    en: 'Cylinder cutaway',
    tr: 'Silindir kesiti',
  },
  clearCylinder: {
    en: 'Clear cylinder',
    tr: 'Şeffaf silindir',
  },
  outputShaft: {
    en: 'Output shaft',
    tr: 'Çıkış mili',
  },
  inputShaft: {
    en: 'Input shaft',
    tr: 'Giriş mili',
  },
  crankshaftLabel: {
    en: 'Crankshaft',
    tr: 'Krank mili',
  },
  tdc: {
    en: 'TDC',
    tr: 'ÜÖN',
  },
  bdc: {
    en: 'BDC',
    tr: 'AÖN',
  },
  falling: {
    en: 'Falling',
    tr: 'İniyor',
  },
  rising: {
    en: 'Rising',
    tr: 'Çıkıyor',
  },
} satisfies Catalog
