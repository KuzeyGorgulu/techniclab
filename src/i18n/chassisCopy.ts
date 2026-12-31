import type { Catalog } from './messages'

export const chassisCopy = {
  chassis: {
    en: 'Chassis',
    tr: 'Şasi',
  },
  subtitle: {
    en: 'How do the front and rear modules carry loads into the centre section?',
    tr: 'Ön ve arka modüller yükü merkeze nasıl iletir?',
  },
  phaseName: {
    en: 'Assembly cycle',
    tr: 'Montaj çevrimi',
  },
  isolateSection: {
    en: 'Isolate section',
    tr: 'Bölgeyi ayır',
  },
  all: {
    en: 'All',
    tr: 'Tümü',
  },
  front: {
    en: 'Front',
    tr: 'Ön',
  },
  centre: {
    en: 'Centre',
    tr: 'Merkez',
  },
  rear: {
    en: 'Rear',
    tr: 'Arka',
  },
  initialAssemblyPosition: {
    en: 'Initial assembly position',
    tr: 'Başlangıç birleşimi',
  },
  joinHint: {
    en: 'Press Play to watch the modules separate and reassemble.',
    tr: 'Oynat ile sökme ve birleştirme çevrimini izle.',
  },
  liftTheV6FromItsMounts: {
    en: 'Lift the V6 from its mounts',
    tr: 'V6’yı yuvasından kaldır',
  },
  liftHint: {
    en: 'In this cutaway, the engine connections separate as you lift it.',
    tr: 'Öğretici kesit. Motor kaldırıldığında bağlantıları ayrılır.',
  },
  bodyOpacity: {
    en: 'Body opacity',
    tr: 'Gövde opaklığı',
  },
  highlightTheFrame: {
    en: 'Highlight the frame',
    tr: 'Taşıyıcıları vurgula',
  },
  traceLoadPaths: {
    en: 'Trace load paths',
    tr: 'Yük yollarını izle',
  },
  loadsHint: {
    en: 'Press Play to follow the orange paths. The arrows show direction. Stress magnitudes are not calculated.',
    tr: 'Oynat ile turuncu yolları izle. Oklar yön gösterir. Sayısal gerilme hesabı yapılmaz.',
  },
  assemble: {
    en: 'Assemble',
    tr: 'Birleştir',
  },
  enginePlacement: {
    en: 'Engine placement',
    tr: 'Motor yerleşimi',
  },
  loadPath: {
    en: 'Load path',
    tr: 'Yük yolu',
  },
  structuralFrame: {
    en: 'Structural frame',
    tr: 'Taşıyıcı iskelet',
  },
  section: {
    en: 'Section',
    tr: 'Bölge',
  },
  engagement: {
    en: 'Engagement',
    tr: 'Birleşim',
  },
  detached: {
    en: 'Detached',
    tr: 'Ayrık',
  },
  seated: {
    en: 'Seated',
    tr: 'Yerinde',
  },
  frontModule: {
    en: 'Front module',
    tr: 'Ön modül',
  },
  supportStructure: {
    en: 'Support structure',
    tr: 'Taşıyıcı yapı',
  },
  frontPurpose: {
    en: 'Provides common mounting points for the front suspension and steering.',
    tr: 'Ön süspansiyon ve yönlendirme elemanlarının dayanaklarını aynı düzene bağlar.',
  },
  frontLinks: {
    en: 'Front control arms, steering and centre structure',
    tr: 'Ön salıncaklar, direksiyon ve merkez yapı',
  },
  frontMovement: {
    en: 'Moves straight towards the centre during assembly',
    tr: 'Montajda doğrusal yaklaşma',
  },
  rearModule: {
    en: 'Rear module',
    tr: 'Arka modül',
  },
  rearPurpose: {
    en: 'Aligns the engine and differential axes and supports the rear suspension.',
    tr: 'Motor ve diferansiyelin eksenlerini ilişkilendirir. Arka süspansiyona dayanak olur.',
  },
  rearLinks: {
    en: 'V6, differential, suspension and centre structure',
    tr: 'V6, diferansiyel, süspansiyon ve merkez yapı',
  },
  centreStructure: {
    en: 'Centre structure',
    tr: 'Merkez yapı',
  },
  loadBearing: {
    en: 'Load bearing',
    tr: 'Yük taşıma',
  },
  centerPurpose: {
    en: 'Connects the two axle assemblies. Spaced structural members share the bending load.',
    tr: 'İki aks grubunu bağlar. Birbirinden uzak taşıyıcılar eğilme yüklerini paylaşır.',
  },
  centerLinks: {
    en: 'Front and rear modules, cockpit',
    tr: 'Ön ve arka modüller, kokpit',
  },
  centerMovement: {
    en: 'Fixed reference',
    tr: 'Sabit referans',
  },
  cockpit: {
    en: 'Cockpit',
    tr: 'Kokpit',
  },
  packaging: {
    en: 'Packaging',
    tr: 'Yerleşim',
  },
  seatsPurpose: {
    en: 'Defines the space available to the occupants and limits the space for the engine ahead of the rear axle.',
    tr: 'Yolcuların hacmini belirler. Motorun aksın önünde kaplayabileceği alanı sınırlar.',
  },
  seatsLinks: {
    en: 'Centre structure and rear engine bay',
    tr: 'Merkez yapı, arka motor bölmesi',
  },
  seatsMovement: {
    en: 'Fixed',
    tr: 'Sabit',
  },
  moduleConnectors: {
    en: 'Module connectors',
    tr: 'Birleşim bağlantıları',
  },
  teachingModel: {
    en: 'Teaching model',
    tr: 'Öğretici yaklaşım',
  },
  pinsPurpose: {
    en: 'The connectors reduce relative sliding at the joint between the modules. Their geometry is simplified.',
    tr: 'Ek yerindeki bağlar iki modülün birbirine göre kaymasını azaltır. Gösterim sadeleştirilmiştir.',
  },
  pinsLinks: {
    en: 'Side beams and subframes',
    tr: 'Yan kirişler ve alt yapılar',
  },
  pinsMovement: {
    en: 'Lock together during assembly',
    tr: 'Montaj sırasında kilitlenme',
  },
  midMountedV6: {
    en: 'Mid-mounted V6',
    tr: 'Ortada konumlu V6',
  },
  enginePurpose: {
    en: 'Occupies the space between the seats and the rear axle. Its proximity to the axle keeps the driveline short.',
    tr: 'Koltuklar ile arka aks arasındaki hacmi doldurur. Aks grubuna yakınlık aktarımı kısa tutar.',
  },
  engineLinks: {
    en: 'Crankshaft output and rear frame',
    tr: 'Krank çıkışı, arka iskelet',
  },
  engineMovement: {
    en: 'Lifts out to expose the engine bay',
    tr: 'Yuva incelemesi için temsili kaldırma',
  },
  rearDrivetrain: {
    en: 'Rear drivetrain',
    tr: 'Arka aktarma',
  },
  transmission: {
    en: 'Transmission',
    tr: 'İletim',
  },
  drivePurpose: {
    en: 'Shows the short path between the crankshaft and the rear wheels.',
    tr: 'Krank ile arka tekerlekler arasındaki kısa aktarım hattını gösterir.',
  },
  driveLinks: {
    en: 'Engine and rear hubs',
    tr: 'Motor ve arka göbekler',
  },
  driveMovement: {
    en: 'Fixed in this packaging view',
    tr: 'Bu yerleşim görünümünde sabit',
  },
  frontSteering: {
    en: 'Front steering',
    tr: 'Ön yönlendirme',
  },
  steerPurpose: {
    en: 'Connects the front hubs to the ends of the rack. Steering requires clearance around each hub.',
    tr: 'Ön göbekleri kremayerin iki ucuna bağlar. Dönüş için açıklık gerekir.',
  },
  steerLinks: {
    en: 'Tie rods and front wheels',
    tr: 'Rotlar ve ön tekerlekler',
  },
  wheels: {
    en: 'Wheels',
    tr: 'Tekerlekler',
  },
  groundContact: {
    en: 'Ground contact',
    tr: 'Zemin teması',
  },
  wheelsPurpose: {
    en: 'Carry road loads into the hubs and on to the suspension mounts.',
    tr: 'Yol yüklerini göbeğe ve oradan süspansiyon bağlantılarına iletir.',
  },
  wheelsLinks: {
    en: 'Control arms, hubs and rear half-shafts',
    tr: 'Salıncak, göbek ve arka yarım akslar',
  },
  wheelsMovement: {
    en: 'Move with their module',
    tr: 'Modülle birlikte hareket',
  },
  suspensionMounts: {
    en: 'Suspension mounts',
    tr: 'Süspansiyon bağlantıları',
  },
  loadTransfer: {
    en: 'Load transfer',
    tr: 'Yük aktarımı',
  },
  suspensionPurpose: {
    en: 'Anchor the control arms and springs to the structure.',
    tr: 'Salıncakları ve yayları taşıyıcı yapıdaki sabit noktalara bağlar.',
  },
  suspensionLinks: {
    en: 'Hubs and front or rear frame',
    tr: 'Göbekler ve ön veya arka iskelet',
  },
  bodyCutaway: {
    en: 'Body cutaway',
    tr: 'Gövde kesiti',
  },
  bodyPurpose: {
    en: 'Shows the space needed for the shell surrounding the structure.',
    tr: 'Taşıyıcıların çevresindeki kabuk için gerekli hacmi gösterir.',
  },
  bodyLinks: {
    en: 'Centre structure and axle assemblies',
    tr: 'Merkez yapı ve aks grupları',
  },
  bodyMovement: {
    en: 'Separates in exploded view',
    tr: 'Patlatmada ayrılır',
  },
  loadPaths: {
    en: 'Load paths',
    tr: 'Yük yolları',
  },
  loadPurpose: {
    en: 'Show possible paths for a wheel load to reach the frame. Line width and colour do not indicate stress magnitude.',
    tr: 'Bir tekerden giren kuvvetin çerçeveye ulaşabileceği örnek yolları gösterir. Boyut ve renk gerilme miktarı göstermez.',
  },
  loadLinks: {
    en: 'Hub, control arm, beam and joints',
    tr: 'Göbek, salıncak, kiriş ve ekler',
  },
  loadMovement: {
    en: 'Illuminated traces show load direction',
    tr: 'Yönü anlatan ışıklı izler',
  },
  what: {
    en: 'The chassis supports the axles, engine and cabin. Modular construction lets you build these groups separately and join them at specific mounting points.',
    tr: 'Şasi, aksların, motorun ve kabinin taşıyıcı temelidir. Modülerlik, bu grupların ayrı kurulup belirli bağlantılarda birleşmesini sağlar.',
  },
  why: {
    en: 'Stiffness measures resistance to deformation under load. A flexible joint can alter wheel alignment and move gears out of mesh.',
    tr: 'Rijitlik, yük altında şekil değiştirmeye karşı dirençtir. Esnek bir bağlantı, tekerleklerin yönünü ve dişlilerin hizasını bozabilir.',
  },
  how: {
    en: 'A road load travels from the hub through the control arms and their mounts to the beams. A closed frame around a joint constrains motion in more directions than a single pin.',
    tr: 'Yoldaki bir kuvvet göbekten salıncaklara, onların dayanaklarından kirişlere iletilir. Ekle çevrili kapalı bir çerçeve, tek bir pimden daha fazla hareket yönünü kısıtlar.',
  },
  physics: {
    en: 'Weight between the axles creates a bending moment. Unequal loads at diagonally opposite wheels twist the chassis. Orange lines illustrate load paths. This model does not perform finite element analysis (FEA).',
    tr: 'Akslar arasındaki ağırlık eğilme momenti oluşturur. Çapraz tekerleklerin farklı yükleri gövdeyi burmaya çalışır. Turuncu çizgiler temsili yük yollarıdır. Sonlu elemanlar analizi (FEA) yapılmaz.',
  },
  difference: {
    en: 'The set uses perforated beams and pins. The real GT uses a carbon-fibre monocoque to support the cabin, with separate roles for its steel roll cage and aluminium subframes. The layout here is illustrative.',
    tr: 'Sette delikli kiriş ve pimler kullanılır. Gerçek GT’nin karbon fiber monokoku kabini taşır. Çelik koruma kafesi ile alüminyum alt yapılar farklı görevler üstlenir. Görsel yerleşim öğreticidir.',
  },
  experiment: {
    en: 'Open Engine placement and lower the V6. Examine the limited space between the seats, axle and engine. Allocating this space is central to vehicle packaging.',
    tr: 'Motor yerleşiminde V6’yı aşağı indir. Koltuk, aks ve motor arasındaki sınırlı alanı incele. Bu hacim paylaşımı araç yerleşim tasarımının (packaging) temelidir.',
  },
  stage: {
    en: 'Joining the front and rear assemblies',
    tr: 'Ön ve arka grubun birleştirilmesi',
  },
  pages: {
    en: 'pp. 43, 91, 94, 271',
    tr: 's. 43, 91, 94, 271',
  },
  step1: {
    en: 'Build the upper rear frame in step 63. Assemble the front module separately.',
    tr: '63. adımda arka üst çerçeveyi hazırla. Ön modülü ayrı kur.',
  },
  step2: {
    en: 'In step 126, align both modules along the centreline. Check that the centre shaft and pin engage.',
    tr: '126. adımda iki grubu orta hat boyunca hizala. Ortadaki mil ve pimin oturduğunu denetle.',
  },
  step3: {
    en: 'Once the joints are complete, check the clearance of the centre lever in step 132. Fit the wheels in step 456.',
    tr: 'Bağlantıları tamamladıktan sonra 132. adımdaki orta kolun boşluğunu kontrol et. Tekerlekler 456. adımda takılır.',
  },
  caution: {
    en: 'The first joint is still flexible. Support both ends of the model. Use the manual for the connector layout.',
    tr: 'İlk birleşim henüz tam rijit değildir. Modeli bir ucundan kaldırma. Simülasyondaki ek parçaları montaj şeması olarak kullanma.',
  },
  check: {
    en: 'Support both modules on a flat surface. Once the joints are secure, gently turn the steering input and rear hubs separately. Stop if either binds.',
    tr: 'İki modülü düz zeminde destekle. Bağlantılar pekişince direksiyon girişini ve arka göbekleri ayrı ayrı, hafifçe çevir. Sıkışma hissedersen dur.',
  },
  monocoque: {
    en: 'Monocoque',
    tr: 'Monokok',
  },
  centreBeams: {
    en: 'Centre beams',
    tr: 'Merkez kirişler',
  },
  v6Engine: {
    en: 'V6 engine',
    tr: 'V6 motor',
  },
} satisfies Catalog
