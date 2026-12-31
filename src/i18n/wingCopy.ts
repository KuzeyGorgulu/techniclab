import type { Catalog } from './messages'

export const wingCopy = {
  rearWing: {
    en: 'Rear wing',
    tr: 'Arka kanat',
  },
  subtitle: {
    en: 'How does the red cockpit lever raise the wing?',
    tr: 'Kokpitteki kırmızı kol kanadı nasıl kaldırır?',
  },
  phaseName: {
    en: 'Wing cycle',
    tr: 'Kanat çevrimi',
  },
  initialLeverPosition: {
    en: 'Initial lever position',
    tr: 'Başlangıç kol konumu',
  },
  positionHint: {
    en: 'At 100% the lever leans back and the wing is raised.',
    tr: '%100 konumunda kol geriye yatmış, kanat kalkmıştır.',
  },
  illustrativeWingAngle: {
    en: 'Illustrative wing angle',
    tr: 'Temsili kanat açısı',
  },
  angleHint: {
    en: '0° represents V-Max and 60° represents the air brake. Actual activation angles are not modelled.',
    tr: '0° V-Max örneği, 60° temsili hava freni. Gerçek eşik açıları modellenmedi.',
  },
  illustrativeVehicleSpeed: {
    en: 'Illustrative vehicle speed',
    tr: 'Temsili araç hızı',
  },
  kmH: {
    en: 'km/h',
    tr: 'km/sa',
  },
  airflow: {
    en: 'Airflow',
    tr: 'Hava akışı',
  },
  cycleTheWingAutomatically: {
    en: 'Cycle the wing automatically',
    tr: 'Kanadı otomatik hareket ettir',
  },
  cycleHint: {
    en: 'When off, only the airflow advances. Arrow length shows relative force. The model does not run a CFD calculation.',
    tr: 'Kapalıyken yalnızca hava akışı ilerler. Renkli okların boyu göreli kuvveti gösterir. CFD hesabı yapılmaz.',
  },
  closed: {
    en: 'Closed',
    tr: 'Kapalı',
  },
  open: {
    en: 'Open',
    tr: 'Açık',
  },
  leverCycle: {
    en: 'Lever cycle',
    tr: 'Kol çevrimi',
  },
  airBrake: {
    en: 'Air brake',
    tr: 'Hava freni',
  },
  lowSpeed: {
    en: 'Low speed',
    tr: 'Düşük hız',
  },
  highSpeed: {
    en: 'High speed',
    tr: 'Yüksek hız',
  },
  lever: {
    en: 'Lever',
    tr: 'Kol',
  },
  liftTravel: {
    en: 'Lift travel',
    tr: 'Kaldırma',
  },
  speed: {
    en: 'Speed',
    tr: 'Hız',
  },
  angle: {
    en: 'Angle',
    tr: 'Açı',
  },
  dragIndex: {
    en: 'Drag index',
    tr: 'Direnç indeksi',
  },
  drag2017: {
    en: 'Drag · 2017',
    tr: 'Direnç · 2017',
  },
  downforceIndex: {
    en: 'Downforce index',
    tr: 'Basma indeksi',
  },
  redLever: {
    en: 'Red lever',
    tr: 'Kırmızı kol',
  },
  input: {
    en: 'Input',
    tr: 'Girdi',
  },
  leverPurpose: {
    en: 'Transmits hand movement to the horizontal link. Push the upper end backwards.',
    tr: 'El hareketini yatay kola iletir. Üst ucu geriye doğru it.',
  },
  leverLinks: {
    en: 'Fixed pivot shaft and connecting link',
    tr: 'Sabit dönme mili, bağlantı kolu',
  },
  leverMovement: {
    en: 'Limited rotation',
    tr: 'Sınırlı dönme',
  },
  connectingLink: {
    en: 'Connecting link',
    tr: 'Bağlantı kolu',
  },
  transmission: {
    en: 'Transmission',
    tr: 'Aktarım',
  },
  rodPurpose: {
    en: 'Transmits force between the pins of two equal cranks.',
    tr: 'İki eş krankın pimleri arasında kuvvet taşır.',
  },
  rodLinks: {
    en: 'Red lever and rear crank',
    tr: 'Kırmızı kol ve arka krank',
  },
  rodMovement: {
    en: 'Translates at constant length',
    tr: 'Boyu sabit öteleme',
  },
  liftArms: {
    en: 'Lift arms',
    tr: 'Kaldırma kolları',
  },
  output: {
    en: 'Output',
    tr: 'Çıkış',
  },
  rockerPurpose: {
    en: 'Raise both sides of the panel together as the crank turns.',
    tr: 'Krankın dönüşüyle panelin iki yanını birlikte kaldırır.',
  },
  rockerLinks: {
    en: 'Transverse shaft, wing and link',
    tr: 'Enine mil, kanat, bağlantı kolu',
  },
  rockerMovement: {
    en: 'Rotation about a fixed pin',
    tr: 'Sabit pim çevresinde dönme',
  },
  movingSurface: {
    en: 'Moving surface',
    tr: 'Hareketli yüzey',
  },
  bladePurpose: {
    en: 'The set’s panel rises. On the car, the wing deflects airflow and changes downforce and drag.',
    tr: 'Sette yükselen paneldir. Gerçek araçta akışı saptırarak basma ve direnç kuvvetlerini değiştirir.',
  },
  bladeLinks: {
    en: 'Support arms or actuator joints',
    tr: 'Taşıyıcı kollar veya aktüatör mafsalları',
  },
  bladeMovement: {
    en: 'Lift travel and, in engineering mode, a change in angle',
    tr: 'Kaldırma, gerçek modda açı değişimi',
  },
  rearFrame: {
    en: 'Rear frame',
    tr: 'Arka çerçeve',
  },
  support: {
    en: 'Support',
    tr: 'Taşıyıcı',
  },
  basePurpose: {
    en: 'Provides fixed mounting points for the control mechanism.',
    tr: 'Kumanda mekanizmasına sabit dayanak sağlar.',
  },
  baseLinks: {
    en: 'Chassis and pivot bearings',
    tr: 'Şasi ve mafsal yatakları',
  },
  baseMovement: {
    en: 'Fixed',
    tr: 'Sabit',
  },
  actuator: {
    en: 'Actuator',
    tr: 'Aktüatör',
  },
  teachingModel: {
    en: 'Teaching model',
    tr: 'Öğretici yaklaşım',
  },
  actuatorPurpose: {
    en: 'Illustrative telescopic arms raise the surface. The pivots change its angle.',
    tr: 'Temsili teleskopik kollar yüzeyi yükseltir. Mafsallar açısını değiştirir.',
  },
  actuatorLinks: {
    en: 'Rear frame and wing',
    tr: 'Arka çerçeve ve kanat',
  },
  actuatorMovement: {
    en: 'Linear movement inside the body',
    tr: 'Gövde içinde doğrusal hareket',
  },
  flowTraces: {
    en: 'Flow traces',
    tr: 'Akış izleri',
  },
  flowPurpose: {
    en: 'Show air travelling from front to rear relative to the car. The flow field is illustrative.',
    tr: 'Araca göre havanın önden arkaya ilerleyişini anlatır. Hesaplanmış akış alanı yoktur.',
  },
  flowLinks: {
    en: 'Wing surface',
    tr: 'Kanat yüzeyi',
  },
  flowMovement: {
    en: 'Tracers move in proportion to speed',
    tr: 'Hızla orantılı izleyiciler',
  },
  forceArrows: {
    en: 'Force arrows',
    tr: 'Kuvvet okları',
  },
  forcesPurpose: {
    en: 'The orange arrow shows rearward drag and the cyan arrow shows downforce. Each axis has its own normalisation.',
    tr: 'Turuncu ok geriye doğru direnci, camgöbeği ok aşağı basmayı gösterir. Her eksen ayrı normalize edilir.',
  },
  forcesLinks: {
    en: 'Vehicle and airflow',
    tr: 'Araç ve hava akışı',
  },
  forcesMovement: {
    en: 'Vectors scaled with speed squared',
    tr: 'Hızın karesiyle ölçeklenen vektörler',
  },
  what: {
    en: 'The movable rear wing directs airflow at the rear of the car. In the set, observe how its position follows the red lever.',
    tr: 'Hareketli arka kanat, aracın arkasında hava akışını yönlendirir. Sette kırmızı kolun konumunu görürsün.',
  },
  why: {
    en: 'At high speed, downforce can increase the vertical load on the tyres. Extra drag requires more power to maintain speed.',
    tr: 'Yüksek hızda basma kuvveti lastiklerin taşıdığı düşey yükü artırabilir. Fazladan hava direnci ise hızı korumak için daha fazla güç gerektirir.',
  },
  how: {
    en: 'Equal arms turn through equal angles in the illustrative four-bar linkage. Push the top of the lever back to rotate the rear shaft and raise the wing. In engineering mode an illustrative actuator controls lift and tilt.',
    tr: 'Temsili dört çubukta eş kollar aynı açıda döner. Kolun üstünü geriye doğru itince arka mil döner ve kanat yükselir. Gerçek modda temsili aktüatör kaldırma ve eğimi yönetir.',
  },
  physics: {
    en: 'F = ½ ρ v² A C. Speed is in m/s and the assumed air density is 1.225 kg/m³. Only the closed V-Max position uses Ford’s 2017 values of Cd = 0.388 and A = 1.779 m². At 200 km/h, drag on the whole vehicle is about 1.30 kN.',
    tr: 'F = ½ ρ v² A C. Hız m/s, hava yoğunluğu 1,225 kg/m³ varsayıldı. Yalnızca kapalı V-Max için Ford 2017 verileriyle Cd = 0,388 ve A = 1,779 m² kullanılır. 200 km/sa hızda bütün aracın direnci yaklaşık 1,30 kN olur.',
  },
  difference: {
    en: 'The 2022 manual describes low, high and air-brake positions. Open-position drag and all downforce values are dimensionless teaching indices. At 200 km/h, the closed-wing drag index is 1. Downforce uses an independent scale. The model does not run CFD.',
    tr: '2022 kılavuzunda alçak, yüksek ve hava freni konumları var. Açık konumun direnci ve tüm basma değerleri boyutsuz, öğretici indekslerdir. 200 km/sa hızda kapalı direnç indeksi 1’dir. Basma ölçeği bağımsızdır. CFD yapılmaz.',
  },
  experiment: {
    en: 'In engineering mode switch between Low speed and High speed. At a fixed angle, doubling the speed quadruples both indices. Then watch the orange arrow in the air-brake position.',
    tr: 'Gerçek modda Düşük hız ve Yüksek hız arasında geçiş yap. Açı sabitken hız iki katına çıkar, her iki indeks dört kat olur. Sonra hava freninde turuncu oku izle.',
  },
  stage: {
    en: 'Cockpit control and wing',
    tr: 'Kokpit kumandası ve kanat',
  },
  pages: {
    en: 'pp. 57–61, 92–94, 266–270',
    tr: 's. 57–61, 92–94, 266–270',
  },
  step1: {
    en: 'In steps 76–80, check the long shaft connections.',
    tr: '76–80. adımlarda uzun milin bağlantılarını kontrol et.',
  },
  step2: {
    en: 'In steps 127–132, fit the red-tipped lever to the centre link.',
    tr: '127–132. adımlarda kırmızı uçlu kolu orta bağlantıya yerleştir.',
  },
  step3: {
    en: 'Add the rod beneath the wing in step 447. Seat the wing at the rear in steps 454 and 455 and complete the lower connection.',
    tr: '447. adımda kanat altındaki rotu ekle. 454 ve 455’te kanadı arkaya oturtup alt bağlantısını tamamla.',
  },
  caution: {
    en: 'Keep the pivots free. Check hole orientations against the manual. The arm lengths and four-bar geometry shown here are illustrative.',
    tr: 'Mafsalların serbestliğini koru. Çizimdeki delik yönlerini kılavuzla karşılaştır. Buradaki kol boyları ve dört çubuk düzeni temsilidir.',
  },
  check: {
    en: 'Gently push the red lever back without loading the wing. If both sides do not rise together, stop and recheck the lower rod.',
    tr: 'Kanada yük vermeden kırmızı kolu geriye doğru hafifçe it. İki yan birlikte yükselmiyorsa dur ve alt rotu yeniden kontrol et.',
  },
  liftArm: {
    en: 'Lift arm',
    tr: 'Kaldırma kolu',
  },
  drag: {
    en: 'Drag',
    tr: 'Direnç',
  },
  downforce: {
    en: 'Downforce',
    tr: 'Basma',
  },
} satisfies Catalog
