
import { FaSprayCan, FaCarCrash, FaShieldAlt, FaWrench } from 'react-icons/fa';

export const services = [
  {
    id: 'boya',
    title: 'Oto Boya',
    icon: <FaSprayCan />,
    image: '/images/boya-cover.png',
    description: `Aracınızın boyası zamanla güneş, kuş pisliği ve dış etkenlerle matlaşır. ARK Auto Garage olarak, profesyonel boya ekibimizle aracınızı fabrika standartlarına kavuşturuyoruz.`,
    features: ['Bilgisayarlı Renk Tespiti', 'Orijinal Vernik ve Astar', '3 Yıl Boya Garantisi', 'Profesyonel Ekip'],
    whyUs: [
      '20 yılı aşkın tecrübe ile binlerce aracı fabrika kalitesinde boyadık.',
      '%100 renk uyumu sağlayan bilgisayarlı renk tespit sistemi kullanıyoruz.',
      '3 yıl yazılı boya garantisi veriyoruz.',
      'Avrupa menşeli orijinal boyalar kullanıyoruz.'
    ],
    process: [
      { step: 1, title: 'Hasar Tespiti', desc: 'Aracınız detaylı incelenir, hasarlı bölgeler belirlenir.' },
      { step: 2, title: 'Yüzey Hazırlığı', desc: 'Eski boya ve pas temizlenir, yüzey zımparalanır.' },
      { step: 3, title: 'Astar Uygulaması', desc: 'Korozyona karşı koruyucu astar katmanları uygulanır.' },
      { step: 4, title: 'Renk Tespiti', desc: 'Bilgisayarlı cihazla aracınızın orijinal renk kodu analiz edilir.' },
      { step: 5, title: 'Boyama', desc: 'Profesyonel tabancalarla boya uygulanır.' },
      { step: 6, title: 'Vernik', desc: 'Vernik katmanı eklenir ve kurutulur.' },
      { step: 7, title: 'Polisaj & Kontrol', desc: 'Son polisaj yapılır, kalite kontrol sonrası araç teslim edilir.' }
    ],
    deliveryTime: 'Standart parça boyama işlemleri 2-3 iş günü içinde tamamlanır. Komple boya işlemleri araç durumuna göre 5-7 iş günü sürebilir.',
    scope: ['Hasar tespiti ve raporlama', 'Yüzey hazırlığı', 'Astar ve dolgu uygulaması', 'Renk eşleştirme', 'Boya uygulaması', 'Vernik', 'Final polisaj', 'Garanti belgesi'],
    policy: 'Tüm boyama işlemlerinde Avrupa menşeli orijinal boyalar kullanılmaktadır. Boya garantisi 3 yıl olup, solma, kabuklanma ve renk sapmasını kapsar.',
    serviceArea: 'İstanbul Avrupa ve Anadolu yakası genelinde hizmet vermekteyiz.',
    faq: [
      { q: 'Boya işlemi ne kadar sürer?', a: 'Tek parça boyama 1-2 gün, komple boya 5-7 iş günü sürer.' },
      { q: 'Orijinal renk tutturulabilir mi?', a: 'Evet, bilgisayarlı renk tespit sistemimiz ile %100 orijinal renk uyumu sağlıyoruz.' },
      { q: 'Boya garantisi var mı?', a: 'Evet, tüm boya işlemlerimiz 3 yıl yazılı garantilidir.' }
    ]
  },
  {
    id: 'kaporta',
    title: 'Kaporta Onarımı',
    icon: <FaCarCrash />,
    image: '/images/kaporta-cover.png',
    description: `Kaza sonrası aracınızın şasisinde veya kaportasında oluşan hasarları, fabrika standartlarına uygun şekilde onarıyoruz.`,
    features: ['Şasi Robotu ile Düzeltme', 'Orijinal Parça Değişimi', 'Alüminyum ve Çelik Onarımı', 'Puntalama Teknolojisi'],
    whyUs: [
      'Milimetrik hassasiyet sağlayan şasi düzeltme sistemimiz mevcut.',
      'Tüm büyük markaların orijinal yedek parçalarına erişimimiz var.',
      'Alüminyum gövdeli araçlar için özel eğitimli personel.',
      'Kaynak ve puntalama işlemlerinde fabrika standartları.'
    ],
    process: [
      { step: 1, title: 'Hasar Analizi', desc: 'Araç detaylı incelenir, şasi ölçümü yapılır.' },
      { step: 2, title: 'Sökme İşlemi', desc: 'Hasarlı parçalar dikkatli şekilde sökülür.' },
      { step: 3, title: 'Şasi Düzeltme', desc: 'Şasi robotu ile milimetrik düzeltme yapılır.' },
      { step: 4, title: 'Parça Değişimi', desc: 'Onarılamayacak parçalar orijinal parçalarla değiştirilir.' },
      { step: 5, title: 'Kaynak & Montaj', desc: 'Profesyonel kaynak ve montaj işlemleri uygulanır.' },
      { step: 6, title: 'Boyama', desc: 'Onarılan bölgeler boyanır.' },
      { step: 7, title: 'Kalite Kontrol', desc: 'Final kontrol ve test sürüşü yapılır.' }
    ],
    deliveryTime: 'Küçük hasarlar 3-5 gün, orta hasarlar 1-2 hafta, ağır kaza onarımları 2-4 hafta sürebilir.',
    scope: ['Şasi ölçüm ve düzeltme', 'Parça sökme ve montaj', 'Kaynak işlemleri', 'Puntalama', 'Parça değişimi', 'Boyama', 'Kalibrasyon'],
    policy: 'Parça değişimlerinde müşteri tercihine göre orijinal veya eşdeğer parça kullanılabilir.',
    serviceArea: 'İstanbul genelinde hizmet vermekteyiz. Ağır hasarlı araçlar için çekici hizmeti mevcuttur.',
    faq: [
      { q: 'Şasi çekimi sonrası araç güvenli mi?', a: 'Evet, robotik sistemle fabrika ölçülerine getirilir ve güvenlidir.' },
      { q: 'Orijinal parça mı kullanıyorsunuz?', a: 'Müşteri tercihine göre orijinal veya kaliteli eşdeğer parça kullanıyoruz.' },
      { q: 'Çekici hizmeti var mı?', a: 'Evet, 7/24 çekici hizmetimiz mevcuttur.' }
    ]
  },
  {
    id: 'firin-boya',
    title: 'Fırın Boya',
    icon: <FaSprayCan />,
    image: '/images/firin-boya-cover.png',
    description: `Fırınlı boya teknolojisi, profesyonel araç boyama işlemlerinin en kaliteli yöntemidir. 60°C sıcaklıkta özel fırınlama kabininde uygulanan bu teknik, boyanın moleküler düzeyde sertleşmesini sağlar ve fabrika kalitesinde sonuç verir.`,
    features: ['60°C Fırınlama', 'Tozsuz Steril Kabin', 'ISO Standartlarında Uygulama', 'Fabrika Kalitesi Sonuç'],
    whyUs: [
      'Son teknoloji fırınlı boya kabini ile çalışıyoruz.',
      '60°C sabit sıcaklıkta kontrollü fırınlama.',
      'Tozsuz ve steril ortamda uygulama.',
      'Fabrika kalitesinde boya dayanıklılığı.',
      'Uluslararası standartlara uygun süreçler.'
    ],
    process: [
      { step: 1, title: 'Yüzey Hazırlığı', desc: 'Araç yüzeyi dekontamine edilir, eski boya ve pas temizlenir.' },
      { step: 2, title: 'Astar Uygulaması', desc: 'Korozyona karşı koruyucu astar katmanları uygulanır.' },
      { step: 3, title: 'Renk Eşleştirme', desc: 'Spektrofotometre ile orijinal renk kodu analiz edilir.' },
      { step: 4, title: 'Boya Uygulaması', desc: 'Robotik tabancalarla homojen boya katmanı uygulanır.' },
      { step: 5, title: 'Fırınlama', desc: '60°C\'de 45 dakika fırınlama ile moleküler sertleşme sağlanır.' },
      { step: 6, title: 'Vernik Katmanı', desc: 'UV koruyucu vernik uygulanır ve tekrar fırınlanır.' },
      { step: 7, title: 'Kalite Kontrol', desc: 'Parlaklık ve renk uyumu ölçülür, araç teslime hazırlanır.' }
    ],
    deliveryTime: 'Parça bazlı fırın boya 2-3 iş günü, komple araç boyama 5-7 iş günü sürmektedir.',
    scope: ['Yüzey hazırlığı', 'Astar uygulaması', 'Bilgisayarlı renk eşleştirme', 'Fırınlı boya uygulaması', 'UV koruyucu vernik', 'Kalite kontrol ve garanti'],
    policy: 'Fırın boya işlemlerinde Spies Hecker, Standox ve Glasurit marka orijinal boyalar kullanılmaktadır. 3 yıl yazılı garanti verilmektedir.',
    serviceArea: 'İstanbul genelinde hizmet vermekteyiz. Araç alım-teslim hizmeti mevcuttur.',
    faq: [
      { q: 'Fırın boya normal boyadan farkı nedir?', a: 'Fırın boya 60°C\'de sertleşir, normal boya oda sıcaklığında kurur. Fırın boya çok daha dayanıklıdır.' },
      { q: 'Fırın boya ne kadar dayanır?', a: 'Doğru bakımla 10-15 yıl ve üzeri dayanır.' },
      { q: 'Renk uyumu garantili mi?', a: 'Evet, spektrofotometre ile %100 renk uyumu sağlıyoruz.' },
      { q: 'Garanti süresi ne kadar?', a: '3 yıl yazılı garanti verilmektedir.' }
    ]
  },
  {
    id: 'seramik-kaplama',
    title: 'Seramik Kaplama',
    icon: <FaShieldAlt />,
    image: '/images/seramik-kaplama-cover.png',
    description: `Seramik kaplama, aracınızın boyasını çiziklere, kire, UV ışınlarına ve kimyasallara karşı koruyan nano-teknoloji bazlı bir koruma katmanıdır. 9H sertliğinde cam benzeri bir yüzey oluşturarak boyanızı yıllarca korur.`,
    features: ['9H Sertlik Derecesi', 'UV Koruma', 'Hidrofobik Yüzey', '3-5 Yıl Koruma'],
    whyUs: [
      'A sınıfı seramik kaplama ürünleri kullanıyoruz.',
      '9H sertliğinde maksimum koruma sağlıyoruz.',
      'Sertifikalı ve eğitimli uygulama ekibi.',
      '5 yıla kadar koruma garantisi.',
      'Detaylı uygulama öncesi boya düzeltme.'
    ],
    process: [
      { step: 1, title: 'Derin Temizlik', desc: 'Araç özel şampuan ve demir tozu ile yıkanır.' },
      { step: 2, title: 'Dekontaminasyon', desc: 'Kil uygulaması ile yüzey kirlerinden arındırılır.' },
      { step: 3, title: 'Boya Düzeltme', desc: 'Pasta cila ile hareler ve çizikler giderilir.' },
      { step: 4, title: 'Alkol Temizliği', desc: 'Yağdan arındırma için izopropil alkol uygulanır.' },
      { step: 5, title: 'Seramik Uygulama', desc: '2-3 kat seramik kaplama sırayla uygulanır.' },
      { step: 6, title: 'IR Kür', desc: 'Infrared lamba ile hızlandırılmış kürleşme sağlanır.' },
      { step: 7, title: 'Final Kontrol', desc: '24-48 saat sonra son kontrol ve teslim.' }
    ],
    deliveryTime: 'Seramik kaplama işlemi 2-3 gün sürmektedir (kürleşme dahil).',
    scope: ['Derin yıkama', 'Dekontaminasyon', 'Boya düzeltme', 'Çok katmanlı seramik uygulama', 'IR kür', 'Bakım seti'],
    policy: 'Seramik kaplama garantisi 3-5 yıl olup, 6 ayda bir bakım kontrolü önerilmektedir.',
    serviceArea: 'Atölyemizde hizmet verilmektedir. VIP müşteriler için araç alım-teslim mevcuttur.',
    faq: [
      { q: 'Seramik kaplama çizik önler mi?', a: 'Küçük çiziklere karşı korur, ağır darbelerden korumaz.' },
      { q: 'Ne kadar süre koruma sağlar?', a: 'Bakıma bağlı olarak 3-5 yıl koruma sağlar.' },
      { q: 'Araç yıkanabilir mi?', a: 'Evet, 7 gün sonra elde yıkama yapılabilir.' },
      { q: 'Seramik kaplama sonrası bakım gerekli mi?', a: 'Evet, 6 ayda bir bakım spreyi ile desteklenmeli.' }
    ]
  },
  {
    id: 'pasta-cila',
    title: 'Pasta Cila',
    icon: <FaWrench />,
    image: '/images/pasta-cila-cover.png',
    description: `Pasta cila işlemi, aracınızın boyasındaki hareleri, ince çizikleri ve mat görünümü ortadan kaldırarak showroom parlaklığını geri kazandırır. Profesyonel detailing hizmetimiz ile aracınız ilk günkü gibi pırıl pırıl olur.`,
    features: ['Hare Giderme', 'Çizik Düzeltme', 'Showroom Parlaklığı', 'Wax/Sealant Koruma'],
    whyUs: [
      'Profesyonel polisaj makineleri kullanıyoruz.',
      'Piyasanın en kaliteli detailing ürünleri ile çalışıyoruz.',
      '3 aşamalı polisaj sistemi ile maksimum parlaklık.',
      'Detailing uzmanı sertifikalı personel.',
      'Aracınızın değerini koruyoruz.'
    ],
    process: [
      { step: 1, title: 'Yıkama', desc: 'Köpük tabanca ile güvenli yıkama yapılır.' },
      { step: 2, title: 'Kil Uygulaması', desc: 'Yüzey kirleri clay bar ile temizlenir.' },
      { step: 3, title: 'Boya Ölçümü', desc: 'Boya kalınlığı ölçülerek polisaj seviyesi belirlenir.' },
      { step: 4, title: 'Kaba Pasta', desc: 'Derin çizik ve hareler için kaba pasta uygulanır.' },
      { step: 5, title: 'İnce Pasta', desc: 'Yüzey pürüzsüzleştirilir.' },
      { step: 6, title: 'Cila', desc: 'Finishing polish ile ayna parlaklığı sağlanır.' },
      { step: 7, title: 'Koruma', desc: 'Carnauba wax veya sealant ile koruma yapılır.' }
    ],
    deliveryTime: 'Tek kademe pasta cila 4-6 saat, çok kademeli detailing 1-2 gün sürmektedir.',
    scope: ['Güvenli yıkama', 'Dekontaminasyon', 'Boya ölçümü', 'Çok kademeli polisaj', 'Wax/Sealant koruma', 'İç temizlik'],
    policy: 'Pasta cila işlemi boya kalınlığına bağlıdır. İnce boyalı araçlarda işlem sınırlı olabilir.',
    serviceArea: 'Atölyemizde hizmet verilmektedir.',
    faq: [
      { q: 'Pasta cila boyayı aşındırır mı?', a: 'Profesyonel uygulamada boya kalınlığı ölçülerek güvenli düzeltme yapılır.' },
      { q: 'Ne sıklıkla yaptırmalıyım?', a: 'Yılda 1-2 kez yeterlidir.' },
      { q: 'Showroom parlaklığı ne kadar sürer?', a: 'Wax ile 2-3 ay, sealant ile 6 ay koruma sağlanır.' },
      { q: 'Siyah araçlardaki hareler gider mi?', a: 'Evet, siyah araçlar için özel tekniklerle tam düzeltme sağlanır.' }
    ]
  }
];
