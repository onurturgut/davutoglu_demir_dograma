import stairsImage from "@/assets/metal-stairs.jpg";
const gate = "/projects/davutoglu/surgulu-bahce-kapisi.webp";
const stairs =
  (stairsImage as { src?: string }).src ?? (stairsImage as unknown as string);
const storage = "/projects/davutoglu/metal-odunluk.webp";
const workshop = "/projects/davutoglu/atolye-dis-cephe.webp";
const customFabricationWorkshop =
  "/services/ozel-metal-imalat/atolye-kaynak-imalat.webp";
export const images = { gate, stairs, storage, workshop };
export type FAQ = { question: string; answer: string };
export type Service = {
  slug: string;
  title: string;
  description: string;
  image: string;
  category: string;
  content: string;
  uses: string[];
  faqs: FAQ[];
  gallery?: { url: string; alt: string }[];
  video?: string;
};
export type ServiceGuide = {
  directAnswer: string;
  scope: string[];
  materials: { title: string; text: string }[];
  process: string[];
  priceFactors: string[];
  duration: string;
  extraFaqs: FAQ[];
};
export const services: Service[] = [
  {
    slug: "bahce-kapisi",
    title: "Demir ve Bahçe Kapıları",
    description: "Mekânınıza uyum sağlayan, özel ölçülü kapı çözümleri.",
    image: gate,
    gallery: [
      {
        url: "/services/bahce-kapisi/dekoratif-metal-kapi-paneli.webp",
        alt: "Lazer kesim desenli dekoratif metal bahçe kapısı paneli",
      },
    ],
    category: "Kapılar",
    content:
      "Bahçe, bina ve garaj girişleri için metal kapı seçeneklerini birlikte değerlendirebiliriz. Açılış yönü, net geçiş genişliği ve çevredeki mimari, tasarımın başlangıç noktalarıdır. Dış mekânda yüzey koruması ve suyun birikmesini önleyen detaylar önemlidir.",
    uses: [
      "Bahçe ve avlu girişleri",
      "Bina giriş kapıları",
      "Garaj ve işletme girişleri",
    ],
    faqs: [
      {
        question: "Kapı için teklif alırken hangi bilgiler gerekir?",
        answer:
          "Yaklaşık en ve yükseklik, mevcut girişin fotoğrafı, kullanım amacı ve tercih ettiğiniz model başlangıç için yeterlidir. Kesin ölçüler uygulamadan önce değerlendirilmelidir.",
      },
      {
        question: "Dış mekânda hangi yüzey seçilmeli?",
        answer:
          "Nem, yağış ve kullanım koşullarına uygun korozyon koruması değerlendirilmelidir. Boya veya kaplama seçimi malzemeye ve uygulama ortamına bağlıdır.",
      },
    ],
  },
  {
    slug: "metal-merdiven",
    title: "Metal Merdivenler",
    description:
      "İç ve dış mekânlar için işlevsel, dengeli merdiven tasarımları.",
    image: stairs,
    category: "Merdivenler",
    content:
      "Metal merdivenlerde kat yüksekliği, kullanılabilir alan ve geçiş düzeni birlikte ele alınır. Düz, dönüşlü veya farklı planlı seçenekler mekâna göre değerlendirilir. Taşıyıcı sistem, bağlantılar, kaymazlık ve korkuluk ihtiyacı teknik inceleme gerektirir; yangın merdivenleri ayrıca ilgili mevzuata uygun tasarlanmalıdır.",
    uses: [
      "Dış mekân kat bağlantıları",
      "İç mekân ve asma kat erişimi",
      "Yangın kaçış merdiveni talepleri",
    ],
    faqs: [
      {
        question: "Merdiven ölçüleri nasıl belirlenir?",
        answer:
          "Kat yüksekliği ve kullanılabilir yatay alan ölçülür. Basamak ve sahanlık düzeni, kullanım ve ilgili mevzuat dikkate alınarak uzman tarafından belirlenmelidir.",
      },
      {
        question: "Yangın merdiveni her yere uygulanabilir mi?",
        answer:
          "Kaçış güzergâhı ve yapı koşulları incelenmeden karar verilmemelidir. Gerekli proje, izin ve mevzuat koşulları yetkili uzmanlarla değerlendirilmelidir.",
      },
    ],
  },
  {
    slug: "korkuluk-sistemleri",
    title: "Korkuluk Sistemleri",
    description:
      "Balkon, merdiven ve teraslarda mimariyle bütünleşen detaylar.",
    image: "/services/korkuluk-sistemleri/modern-balkon-korkulugu.webp",
    gallery: [
      {
        url: "/services/korkuluk-sistemleri/metal-merdiven-korkulugu.webp",
        alt: "Dış mekân metal merdiven korkuluğu",
      },
      {
        url: "/services/korkuluk-sistemleri/ferforje-korkuluk-modeli.webp",
        alt: "Sivri uçlu klasik ferforje korkuluk modeli",
      },
      {
        url: "/services/korkuluk-sistemleri/ferforje-model-secenekleri.webp",
        alt: "Farklı ferforje korkuluk model seçenekleri",
      },
      {
        url: "/services/korkuluk-sistemleri/ferforje-bahce-korkulugu.webp",
        alt: "Bahçe çevresinde uygulanan ferforje korkuluk ve kapı",
      },
      {
        url: "/services/korkuluk-sistemleri/dekoratif-ferforje-korkuluk.webp",
        alt: "Dekoratif kemerli ferforje bahçe korkuluğu",
      },
    ],
    category: "Korkuluklar",
    content:
      "Korkuluk tasarımında görünüm kadar bağlantı zemini ve kullanım güvenliği de önemlidir. Balkon, teras ve merdiven için dolgu aralıkları, yükseklik ve bağlantı yöntemi ayrı değerlendirilir. Çocukların kullanacağı alanlarda tırmanmayı kolaylaştıran yatay elemanlardan kaçınmak gerekebilir.",
    uses: [
      "Balkon ve teras kenarları",
      "Merdiven korkulukları",
      "Bahçe sınırları",
    ],
    faqs: [
      {
        question: "Korkuluk modelini nasıl seçmeliyim?",
        answer:
          "Mekânın mimarisi, kullanıcılar, bakım ihtiyacı ve güvenlik koşulları birlikte değerlendirilmelidir. Görsel beğeni tek başına yeterli bir seçim ölçütü değildir.",
      },
    ],
  },
  {
    slug: "metal-cati",
    title: "Çardak ve Metal Çatı İşleri",
    description:
      "Dış mekânlarınıza uygun metal taşıyıcı ve üst örtü çözümleri.",
    image: "/services/metal-cati/modern-metal-cardak.webp",
    gallery: [
      {
        url: "/services/metal-cati/bahce-metal-pergola.webp",
        alt: "Bahçede oturma alanını örten metal pergola uygulaması",
      },
      {
        url: "/services/metal-cati/metal-cardak-olcu-secenekleri.webp",
        alt: "Farklı ölçülerde metal çardak seçenekleri",
      },
    ],
    category: "Dış Mekân",
    content:
      "Bahçe çardağı ve metal çatı işlerinde açıklık, zemin, yağış ve rüzgâr koşulları tasarımı etkiler. Taşıyıcı sistem ile üst örtü malzemesi birlikte düşünülmelidir. Yapısal hesap ve gerekli izinler uygulama öncesinde uzmanlarca değerlendirilmelidir.",
    uses: ["Bahçe çardakları", "Teras üst örtüleri", "Metal çatı taşıyıcıları"],
    faqs: [
      {
        question: "Çardak için zemin önemli mi?",
        answer:
          "Evet. Ankrajın güvenliği ve taşıyıcının davranışı zemin koşullarıyla ilişkilidir. Mevcut zeminin uygulamaya uygunluğu incelenmelidir.",
      },
    ],
  },
  {
    slug: "endustriyel-metal-urunler",
    title: "Endüstriyel Metal Ürünler",
    description: "Atölye ve işletmelere özel raf, tezgâh ve servis arabaları.",
    image:
      "/services/endustriyel-metal-urunler/tekerlekli-metal-servis-arabasi.webp",
    video: "/services/endustriyel-metal-urunler/endustriyel-metal-urunler.mp4",
    gallery: [
      {
        url: "/services/endustriyel-metal-urunler/metal-masa-sandalye-seti.webp",
        alt: "Özel imalat metal masa ve sandalye seti",
      },
      {
        url: "/services/endustriyel-metal-urunler/klima-dis-unite-kafesi.webp",
        alt: "Dekoratif metal klima dış ünite koruma kafesi",
      },
      {
        url: "/services/endustriyel-metal-urunler/dekoratif-metal-calisma-masasi.webp",
        alt: "Lazer kesim desenli özel metal çalışma masası",
      },
      {
        url: "/services/endustriyel-metal-urunler/dekoratif-metal-raf.webp",
        alt: "Ahşap raflı dekoratif metal raf sistemi",
      },
      {
        url: "/services/endustriyel-metal-urunler/ozel-metal-dolap-kasasi.webp",
        alt: "Kaynaklı özel metal dolap kasası imalatı",
      },
    ],
    category: "Endüstriyel",
    content:
      "Raf, çalışma tezgâhı ve metal servis arabası tasarımında kullanım yoğunluğu, yerleşim ve taşınacak yükler belirleyicidir. Bölme ölçüleri, tezgâh yüksekliği ve tekerlek ihtiyacı çalışma alanınıza göre değerlendirilir. Taşıma kapasitesi hesap veya doğrulama olmadan varsayılmamalıdır.",
    uses: [
      "Metal raf ve depolama sistemleri",
      "Çalışma tezgâhları",
      "Metal servis arabaları",
    ],
    faqs: [
      {
        question: "Bir rafın yük kapasitesi nasıl belirlenir?",
        answer:
          "Profil, açıklık, bağlantı ve zemin koşulları birlikte hesaplanmalıdır. Görselden kapasite çıkarılamaz; kullanım yükünüzü teklif talebinde paylaşın.",
      },
    ],
  },
  {
    slug: "ozel-metal-imalat",
    title: "Özel İmalat ve Kaynak",
    description: "Fikrinize ve ihtiyacınıza göre şekillenen metal üretimi.",
    image: customFabricationWorkshop,
    category: "Özel İmalat",
    content:
      "Standart ürünlerin karşılamadığı ihtiyaçlar için özel ölçülü metal ürünler değerlendirilebilir. Bir eskiz, referans görsel veya kullanım senaryosu fikri somutlaştırmaya yardımcı olur. Kaynak ve onarım taleplerinde mevcut malzemenin türü, durumu ve kullanım amacı incelenmelidir.",
    uses: [
      "Özel metal odunluklar",
      "Dekoratif metal ürünler",
      "Kaynak ve onarım talepleri",
    ],
    faqs: [
      {
        question: "Çizim olmadan özel imalat talep edebilir miyim?",
        answer:
          "Evet. İhtiyacınızın fotoğrafı, yaklaşık ölçüler veya basit bir eskiz ile başlayabilirsiniz. Uygulanabilirlik ve teknik detaylar ayrıca görüşülmelidir.",
      },
    ],
  },
];
export const serviceGuides: Record<string, ServiceGuide> = {
  "bahce-kapisi": {
    directAnswer:
      "Davutoğlu Demir Doğrama; Elazığ ve ilçelerinde özel ölçü demir bahçe kapısı tasarımı, atölye imalatı ve montajı yapar. Sürgülü, kanatlı ve yaya geçişli kapılar; giriş ölçüsü, kullanım sıklığı, zemin ve mimari beklentiye göre değerlendirilir. Diyarbakır, Bingöl, Malatya ve çevre illerdeki talepler işin kapsamına göre planlanır.",
    scope: [
      "Sürgülü ve kanatlı bahçe kapıları",
      "Yaya geçiş ve bina giriş kapıları",
      "Garaj ve işletme girişleri",
      "Dekoratif panel ve özel ölçü uygulamaları",
      "Mevcut girişe uygun taşıyıcı ve bağlantı detayları",
    ],
    materials: [
      {
        title: "Çelik kutu profil",
        text: "Kapı karkası ve taşıyıcı elemanlar, açıklık ve kullanım koşullarına uygun kesitlerle değerlendirilir.",
      },
      {
        title: "Sac ve metal panel",
        text: "Mahremiyet, görünüm, ağırlık ve rüzgâr etkisi birlikte düşünülerek dolgu seçeneği belirlenir.",
      },
      {
        title: "Yüzey koruması",
        text: "Dış ortamda boya veya uygun kaplama sistemi; nem, yağış ve bakım koşullarına göre seçilir.",
      },
    ],
    process: [
      "Giriş fotoğrafı, yaklaşık ölçü ve kullanım biçimi alınır.",
      "Açılış yönü, zemin, geçiş genişliği ve bağlantı noktaları değerlendirilir.",
      "Model, malzeme, yüzey işlemi ve montaj kapsamı netleştirilir.",
      "Kesin ölçü sonrasında atölye üretimi gerçekleştirilir.",
      "Nakliye, montaj, ayar ve son kontrol tamamlanır.",
    ],
    priceFactors: [
      "Kapının genişliği, yüksekliği ve toplam ağırlığı",
      "Sürgülü veya kanatlı açılış sistemi",
      "Profil, sac, panel ve dekoratif detay seçimi",
      "Direk, ray, tekerlek ve bağlantı ihtiyacı",
      "Yüzey koruması, nakliye ve montaj koşulları",
    ],
    duration:
      "Üretim ve montaj süresi; ölçü, model, yüzey işlemi, malzeme temini ve uygulama yerine göre değişir. Kesin termin, ölçü ve teknik kapsam netleştikten sonra bildirilir.",
    extraFaqs: [
      {
        question: "Sürgülü kapı mı kanatlı kapı mı tercih edilmeli?",
        answer:
          "Giriş genişliği, kapının açılacağı alan, zemin eğimi ve kullanım sıklığına göre karar verilmelidir. Dar manevra alanlarında sürgülü çözüm avantaj sağlayabilir.",
      },
      {
        question: "Mevcut kapı ölçüsüne göre üretim yapılabilir mi?",
        answer:
          "Mevcut açıklık, direkler ve zemin bağlantıları uygunluk açısından incelendikten sonra özel ölçü üretim değerlendirilebilir.",
      },
      {
        question: "Elazığ dışına bahçe kapısı uygulaması yapılıyor mu?",
        answer:
          "Diyarbakır, Bingöl, Malatya ve çevre illerdeki işler; ölçü, nakliye ve montaj kapsamına göre ayrıca planlanır.",
      },
    ],
  },
  "metal-merdiven": {
    directAnswer:
      "Davutoğlu Demir Doğrama, Elazığ ve çevre illerde iç mekân, dış mekân ve asma kat erişimi için özel ölçü metal merdiven çözümleri üretir. Merdiven planı; kat yüksekliği, kullanılabilir alan, basamak düzeni, taşıyıcı sistem ve korkuluk ihtiyacına göre hazırlanır. Yangın kaçış uygulamaları ayrıca ilgili mevzuat ve yetkili proje değerlendirmesi gerektirir.",
    scope: [
      "Düz ve dönüşlü metal merdivenler",
      "İç ve dış mekân kat bağlantıları",
      "Asma kat ve çalışma alanı erişimleri",
      "Merdiven taşıyıcıları, basamaklar ve sahanlıklar",
      "Merdivenle uyumlu korkuluk ve küpeşteler",
    ],
    materials: [
      {
        title: "Çelik profil taşıyıcı",
        text: "Taşıyıcı kesitler açıklık, bağlantı biçimi ve kullanım yüküne göre teknik olarak değerlendirilir.",
      },
      {
        title: "Metal veya karma basamak",
        text: "İç ve dış ortam, kaymazlık, bakım ve mimari beklentiye göre basamak çözümü belirlenir.",
      },
      {
        title: "Korkuluk ve yüzey işlemi",
        text: "Güvenlik elemanları ile boya veya kaplama seçimi kullanım ortamıyla birlikte ele alınır.",
      },
    ],
    process: [
      "Kat yüksekliği, yatay alan ve mevcut bağlantı noktaları belirlenir.",
      "Merdiven planı, basamak düzeni, sahanlık ve korkuluk ihtiyacı değerlendirilir.",
      "Taşıyıcı sistem ve malzeme kapsamı netleştirilir.",
      "Kesin ölçü ve gerekiyorsa teknik proje sonrasında üretim yapılır.",
      "Yerinde montaj, bağlantı ve kullanım kontrolü tamamlanır.",
    ],
    priceFactors: [
      "Kat yüksekliği, merdiven boyu ve plan tipi",
      "Taşıyıcı profil ve basamak malzemesi",
      "Sahanlık, korkuluk ve küpeşte kapsamı",
      "Teknik çizim veya mühendislik değerlendirmesi ihtiyacı",
      "Nakliye, erişim ve montaj koşulları",
    ],
    duration:
      "Metal merdivenin üretim süresi; ölçü, plan tipi, taşıyıcı sistem, basamak ve korkuluk detaylarına göre değişir. Kesin süre, uygulama ve proje kapsamı onaylandıktan sonra verilir.",
    extraFaqs: [
      {
        question: "Metal merdivende korkuluk ayrıca mı planlanır?",
        answer:
          "Korkuluk, merdivenin kullanım şekli ve güvenlik ihtiyaçlarıyla birlikte planlanmalıdır. Bağlantıları taşıyıcı sistemle uyumlu olmalıdır.",
      },
      {
        question: "Dış mekân metal merdiveni paslanır mı?",
        answer:
          "Dış ortam metali korozyon riski taşır. Uygun yüzey hazırlığı, boya veya kaplama ve düzenli bakım kullanım ömrünü etkiler.",
      },
      {
        question: "Merdiven için yalnızca fotoğrafla fiyat alınabilir mi?",
        answer:
          "Fotoğraf ve yaklaşık ölçü ilk değerlendirmeyi kolaylaştırır; kesin teklif için kat yüksekliği, alan, bağlantılar ve kapsam netleştirilmelidir.",
      },
    ],
  },
  "korkuluk-sistemleri": {
    directAnswer:
      "Davutoğlu Demir Doğrama; Elazığ ve çevre illerde balkon, teras, merdiven ve bahçe alanları için özel ölçü metal korkuluk üretimi ve montajı yapar. Korkuluk yüksekliği, dolgu aralıkları, bağlantı zemini, kullanıcı güvenliği ve mimari görünüm birlikte değerlendirilir; gerekli durumlarda ilgili mevzuat ve uzman görüşü esas alınır.",
    scope: [
      "Balkon ve teras korkulukları",
      "İç ve dış mekân merdiven korkulukları",
      "Bahçe çevresi ve giriş korkulukları",
      "Sade profil ve dekoratif metal modeller",
      "Özel ölçü küpeşte ve bağlantı çözümleri",
    ],
    materials: [
      {
        title: "Çelik profil",
        text: "Dikme, çerçeve ve dolgu elemanları uygulama yeri ile bağlantı düzenine göre seçilir.",
      },
      {
        title: "Dekoratif metal eleman",
        text: "Ferforje veya özel desenli detaylar, güvenlik gereksinimlerini engellemeyecek biçimde değerlendirilir.",
      },
      {
        title: "Boya ve kaplama",
        text: "İç veya dış ortam koşullarına uygun yüzey koruması ve bakım planı belirlenir.",
      },
    ],
    process: [
      "Uygulama alanı, kenar uzunlukları ve bağlantı zemini incelenir.",
      "Kullanıcı profili, güvenlik ihtiyacı ve model beklentisi belirlenir.",
      "Dikme aralıkları, dolgu düzeni, yükseklik ve yüzey işlemi netleştirilir.",
      "Kesin ölçüyle atölye üretimi tamamlanır.",
      "Yerinde montaj ve bağlantı kontrolü yapılır.",
    ],
    priceFactors: [
      "Toplam metre, yükseklik ve dikme sayısı",
      "Profil kesitleri ve dolgu modeli",
      "Dekoratif detayların işçilik yoğunluğu",
      "Bağlantı zemini ve montaj erişimi",
      "Yüzey işlemi, nakliye ve uygulama bölgesi",
    ],
    duration:
      "Korkuluk üretim ve montaj süresi; toplam metraj, model, bağlantı biçimi ve yüzey işlemine göre belirlenir. Kesin termin, ölçü ve model onayından sonra paylaşılır.",
    extraFaqs: [
      {
        question: "Korkuluk yüksekliği nasıl belirlenir?",
        answer:
          "Uygulama yeri, düşme riski, kullanıcılar ve geçerli mevzuat birlikte değerlendirilmelidir. Tek bir ölçü her alan için uygun kabul edilmemelidir.",
      },
      {
        question: "Çocukların kullandığı alanlarda nelere dikkat edilmeli?",
        answer:
          "Tırmanmayı kolaylaştıran yatay elemanlar, geniş dolgu aralıkları ve keskin detaylar güvenlik açısından ayrıca değerlendirilmelidir.",
      },
      {
        question: "Mevcut korkuluk yenilenebilir mi?",
        answer:
          "Mevcut bağlantılar ve taşıyıcı zemin incelendikten sonra onarım, güçlendirme veya yenileme seçenekleri değerlendirilebilir.",
      },
    ],
  },
  "metal-cati": {
    directAnswer:
      "Davutoğlu Demir Doğrama; Elazığ, Diyarbakır, Bingöl, Malatya ve çevre illerde bahçe çardağı, pergola ve metal çatı taşıyıcıları için ölçüye özel imalat çözümleri sunar. Açıklık, zemin, rüzgâr, kar ve yağış koşulları ile üst örtü seçimi birlikte değerlendirilir; yapısal hesap ve izin gereken işlerde yetkili uzman süreci gereklidir.",
    scope: [
      "Bahçe çardağı ve metal pergola taşıyıcıları",
      "Teras ve giriş üstü metal örtüler",
      "Metal ve çelik çatı taşıyıcı sistemleri",
      "Üst örtüye uygun aşık ve bağlantı elemanları",
      "Teknik çizime göre atölye imalatı ve montaj",
    ],
    materials: [
      {
        title: "Çelik kutu profil",
        text: "Kolon, kiriş, makas ve aşık kesitleri açıklık ve yapısal gereksinimlere göre değerlendirilir.",
      },
      {
        title: "Üst örtü seçenekleri",
        text: "Sandviç panel veya projeye uygun diğer örtüler; eğim, su tahliyesi, ısı ve görünüm beklentisine göre seçilir.",
      },
      {
        title: "Bağlantı ve yüzey koruması",
        text: "Ankraj, kaynaklı veya cıvatalı birleşimler ile korozyon koruması uygulama koşullarına göre belirlenir.",
      },
    ],
    process: [
      "Alan ölçüsü, açıklık, zemin ve mevcut yapı koşulları belirlenir.",
      "Kullanım amacı, üst örtü ve su tahliyesi ihtiyacı değerlendirilir.",
      "Gerekli teknik çizim, hesap ve izin sorumlulukları netleştirilir.",
      "Onaylanan kapsama göre atölye üretimi yapılır.",
      "Taşıma, montaj, bağlantı ve son kontroller tamamlanır.",
    ],
    priceFactors: [
      "Toplam alan, açıklık ve taşıyıcı sistem geometrisi",
      "Profil kesitleri ve çelik miktarı",
      "Üst örtü, yalıtım ve su tahliye detayları",
      "Teknik proje, hesap ve izin ihtiyacı",
      "Zemin, montaj erişimi, nakliye ve şehir dışı uygulama",
    ],
    duration:
      "Metal çatı ve çardak süresi; alan, taşıyıcı sistem, üst örtü, teknik proje ve saha koşullarına göre değişir. Üretim ve montaj takvimi kesin ölçü ve kapsam onayından sonra belirlenir.",
    extraFaqs: [
      {
        question: "Metal çatı için teknik proje gerekir mi?",
        answer:
          "Yapının niteliği, açıklık, yükler ve yerel izin koşullarına göre proje ve mühendislik hesabı gerekebilir. Bu gereklilik uygulama öncesinde netleştirilmelidir.",
      },
      {
        question: "Üst örtü malzemesi nasıl seçilir?",
        answer:
          "Eğim, yağış, ısı beklentisi, kullanım amacı, açıklık ve bütçe birlikte değerlendirilir. Taşıyıcı sistem de seçilen örtüyle uyumlu olmalıdır.",
      },
      {
        question: "Şehir dışına metal çatı montajı yapılıyor mu?",
        answer:
          "Diyarbakır, Bingöl, Malatya ve çevre illerdeki işler; proje büyüklüğü, taşıma ve montaj koşullarına göre değerlendirilir.",
      },
    ],
  },
  "endustriyel-metal-urunler": {
    directAnswer:
      "Davutoğlu Demir Doğrama; atölye, depo ve işletmeler için özel ölçü metal raf, çalışma tezgâhı, servis arabası, dolap karkası ve koruma kafesi üretir. Ürün ölçüsü; kullanım alanı, taşınacak yük, ergonomi, hareket ihtiyacı ve yerleşim düzenine göre belirlenir. Elazığ ve çevre illerdeki kurumsal talepler proje kapsamına göre değerlendirilir.",
    scope: [
      "Özel ölçü metal raf ve depolama sistemleri",
      "Çalışma tezgâhı ve metal masa karkasları",
      "Tekerlekli servis ve taşıma arabaları",
      "Metal dolap kasası ve koruma kafesleri",
      "İşletmeye özel kaynaklı metal ekipmanlar",
    ],
    materials: [
      {
        title: "Çelik kutu profil",
        text: "Ürün karkası, açıklıklar ve kullanım yükü dikkate alınarak uygun kesitle değerlendirilir.",
      },
      {
        title: "Sac, tabla ve raf yüzeyi",
        text: "Temizlik, aşınma, yük ve çalışma biçimine uygun yüzey çözümü seçilir.",
      },
      {
        title: "Tekerlek ve hareket elemanları",
        text: "Zemin, yük, manevra ve fren ihtiyacına göre tekerlek sistemi ayrıca belirlenir.",
      },
    ],
    process: [
      "Ürünün kullanım amacı, yerleşim alanı ve yük ihtiyacı alınır.",
      "Yaklaşık ölçü, bölme düzeni, ergonomi ve hareket gereksinimi belirlenir.",
      "Malzeme, bağlantı, yüzey ve aksesuar kapsamı netleştirilir.",
      "Kesin ölçü veya onaylı çizimle atölye üretimi yapılır.",
      "Ürün kontrol edilerek teslim veya montaj planlanır.",
    ],
    priceFactors: [
      "Ürün ölçüsü, raf veya bölme sayısı",
      "Taşınacak yük ve gerekli profil kesitleri",
      "Sac, tabla, tekerlek ve aksesuar seçenekleri",
      "Kaynak, taşlama ve yüzey işlemi işçiliği",
      "Adet, nakliye ve montaj gereksinimi",
    ],
    duration:
      "Özel endüstriyel ürünlerde süre; ölçü, adet, yük gereksinimi, malzeme ve aksesuar tedarikine göre değişir. Üretim takvimi onaylanan çizim ve kapsam üzerinden bildirilir.",
    extraFaqs: [
      {
        question: "Tek adet özel ürün üretilebilir mi?",
        answer:
          "Tek adet veya seri talepler teknik uygunluk, ölçü, malzeme ve atölye planına göre değerlendirilebilir.",
      },
      {
        question: "Servis arabasında tekerlek seçimi nasıl yapılır?",
        answer:
          "Taşınacak yük, zemin türü, hareket sıklığı, manevra ve fren ihtiyacı birlikte değerlendirilmelidir.",
      },
      {
        question: "Raf kapasitesi ürün üzerinde belirtilebilir mi?",
        answer:
          "Kapasite ancak malzeme, açıklık, bağlantı ve yük koşulları teknik olarak doğrulandığında güvenilir biçimde belirtilebilir.",
      },
    ],
  },
  "ozel-metal-imalat": {
    directAnswer:
      "Davutoğlu Demir Doğrama, standart ürünlerin karşılamadığı ihtiyaçlar için Elazığ'daki atölyesinde özel ölçü metal imalat ve kaynak işleri gerçekleştirir. Bir eskiz, fotoğraf, teknik çizim veya kullanım senaryosuyla başlayan talepler; ölçü, malzeme, bağlantı, yüzey işlemi ve montaj koşullarına göre üretilebilirlik açısından değerlendirilir.",
    scope: [
      "Özel ölçü metal odunluk ve kabinler",
      "Dekoratif veya işlevsel metal ürünler",
      "Makine ve ekipman için metal karkaslar",
      "Kaynaklı prototip ve tekil üretimler",
      "Uygun bulunan onarım ve güçlendirme talepleri",
    ],
    materials: [
      {
        title: "Çelik profil ve sac",
        text: "Ürünün boyutu, taşıyacağı yük ve kullanım ortamına göre profil ve sac çözümü belirlenir.",
      },
      {
        title: "Panel ve tamamlayıcı malzeme",
        text: "Kabin, koruma veya kapatma ihtiyacına göre metal ya da projeye uygun panel seçenekleri değerlendirilir.",
      },
      {
        title: "Bağlantı ve yüzey işlemi",
        text: "Kaynaklı veya sökülebilir bağlantılar ile boya ve kaplama, kullanım senaryosuna göre seçilir.",
      },
    ],
    process: [
      "Fikir, eskiz, referans görsel veya mevcut ürün fotoğrafı alınır.",
      "Kullanım amacı, ölçü, yük, ortam ve bağlantı gereksinimleri değerlendirilir.",
      "Üretilebilirlik, malzeme ve gerekiyorsa teknik çizim kapsamı netleştirilir.",
      "Onaylanan ölçü ve detaylarla atölye imalatı yapılır.",
      "Kontrol, yüzey işlemi, teslim veya montaj tamamlanır.",
    ],
    priceFactors: [
      "Ürünün ölçüsü, geometrisi ve adet bilgisi",
      "Profil, sac, panel ve aksesuar seçimi",
      "Kaynak ve detay işçiliğinin yoğunluğu",
      "Teknik çizim, prototip veya özel bağlantı ihtiyacı",
      "Yüzey işlemi, nakliye ve montaj kapsamı",
    ],
    duration:
      "Özel imalatta süre; tasarımın netliği, ölçü, malzeme tedariki, işçilik ve adet bilgisine göre değişir. Kesin üretim takvimi teknik kapsam onaylandıktan sonra verilir.",
    extraFaqs: [
      {
        question: "Referans fotoğrafa göre üretim yapılabilir mi?",
        answer:
          "Referans fotoğraf beklentiyi anlatmaya yardımcı olur; nihai ürün mevcut alan, ölçü, malzeme ve teknik uygunluğa göre yeniden değerlendirilir.",
      },
      {
        question: "Kaynakla her metal ürün onarılabilir mi?",
        answer:
          "Hayır. Malzeme türü, hasarın yeri, korozyon, taşıyıcılık ve güvenlik riski incelenmeden onarım kararı verilmemelidir.",
      },
      {
        question: "Şehir dışından özel imalat siparişi verilebilir mi?",
        answer:
          "Diyarbakır, Bingöl, Malatya ve çevre illerdeki talepler; ölçü doğrulama, taşıma ve montaj ihtiyacına göre değerlendirilir.",
      },
    ],
  },
};
export type Project = {
  slug: string;
  title: string;
  category: string;
  image: string;
  serviceSlug: string;
  description: string;
  kind: string;
  gallery?: { url: string; alt: string }[];
  content?: string;
  location?: string;
  material?: string;
  dimensions?: string;
};
export const projects: Project[] = [
  {
    slug: "surgulu-bahce-kapisi",
    title: "Sürgülü Bahçe Kapısı",
    category: "Kapılar",
    image: gate,
    serviceSlug: "bahce-kapisi",
    kind: "Gerçek uygulama",
    description:
      "Yatay metal çizgilerle üretilen, yaya geçiş bölümü bulunan sürgülü bahçe kapısı uygulaması.",
    content:
      "Davutoğlu Demir Doğrama atölyesinde üretilen sürgülü kapı; geniş araç geçişi ile yaya kullanımını aynı tasarımda birleştiriyor.",
    location: "Elazığ",
    material: "Çelik kutu profil ve metal panel",
  },
  {
    slug: "metal-odunluk",
    title: "Özel Tasarım Metal Odunluk",
    category: "Özel İmalat",
    image: storage,
    serviceSlug: "ozel-metal-imalat",
    kind: "Gerçek uygulama",
    description:
      "Bahçe kullanımına uygun, koruyucu çatılı ve yan panelli metal odunluk uygulaması.",
    content:
      "Yakacak odunların düzenli ve hava alarak saklanması için üretilen dış mekân odunluğu, metal taşıyıcı karkas ve üst örtüden oluşuyor.",
    location: "Elazığ",
    material: "Çelik kutu profil ve metal çatı örtüsü",
  },
  {
    slug: "endustriyel-servis-arabalari",
    title: "Endüstriyel Servis Arabaları",
    category: "Endüstriyel",
    image: "/projects/davutoglu/servis-arabasi.webp",
    serviceSlug: "endustriyel-metal-urunler",
    kind: "Atölye üretimi",
    description:
      "İşletme kullanımına göre ölçülendirilmiş metal raf, tezgâh ve tekerlekli servis arabaları.",
    content:
      "Kutu profilden imal edilen ürünler, çalışma alanındaki depolama ve taşıma ihtiyacına göre farklı genişlik ve raf düzenleriyle üretildi.",
    location: "Davutoğlu Demir Doğrama Atölyesi",
    material: "Çelik kutu profil ve sac tabla",
    gallery: [
      {
        url: "/projects/davutoglu/atolye-imalat.webp",
        alt: "Davutoğlu Demir Doğrama atölyesinde metal imalat süreci",
      },
      {
        url: "/projects/davutoglu/atolye-urunler.webp",
        alt: "Atölyede üretilen metal raf ve servis arabaları",
      },
      {
        url: "/projects/davutoglu/atolye-raflar-1.webp",
        alt: "Özel ölçülü metal rafların atölye görünümü",
      },
      {
        url: "/projects/davutoglu/atolye-raflar-2.webp",
        alt: "Metal raf ve çalışma tezgâhı imalatları",
      },
      {
        url: "/projects/davutoglu/atolye-raflar-3.webp",
        alt: "Üretim aşamasındaki endüstriyel metal ürünler",
      },
    ],
  },
  {
    slug: "kablo-tavasi-uygulamasi",
    title: "Endüstriyel Kablo Tavası Uygulaması",
    category: "Endüstriyel",
    image: "/projects/davutoglu/kablo-tavasi-detay.webp",
    serviceSlug: "endustriyel-metal-urunler",
    kind: "Gerçek uygulama",
    description:
      "Duvar ve kolon hatlarına uygun biçimde gerçekleştirilen metal kablo tavası montajı.",
    content:
      "Endüstriyel alandaki kablo güzergâhı, duvar ve betonarme kolonlara sabitlenen konsollarla oluşturuldu.",
    location: "Elazığ",
    material: "Galvaniz kablo tavası ve metal konsollar",
  },
  {
    slug: "celik-cati-projelendirme",
    title: "Çelik Çatı Projelendirme",
    category: "Teknik Çizimler",
    image: "/projects/davutoglu/celik-cati-teknik-proje.webp",
    serviceSlug: "metal-cati",
    kind: "Teknik proje",
    description:
      "Çelik çatı taşıyıcı sisteminin ölçülendirme, üç boyutlu modelleme ve imalat çizimleri.",
    content:
      "Çatı geometrisi, kolon yerleşimi, makaslar ve aşıklar üretim öncesinde SolidWorks ortamında modellenerek teknik paftalara aktarıldı.",
    material: "Çelik kutu profil",
    gallery: [
      {
        url: "/projects/davutoglu/celik-cati-3d-model.webp",
        alt: "SolidWorks ortamında çelik çatı üç boyutlu modeli",
      },
      {
        url: "/projects/davutoglu/celik-cati-cizim-1.webp",
        alt: "Çelik çatı ölçülü teknik çizim paftası",
      },
      {
        url: "/projects/davutoglu/celik-cati-cizim-2.webp",
        alt: "Çelik çatı farklı görünüşlerini gösteren imalat çizimi",
      },
    ],
  },
  {
    slug: "metal-kabin-tasarimi",
    title: "Özel Ölçülü Metal Kabin Tasarımı",
    category: "Teknik Çizimler",
    image: "/projects/davutoglu/metal-kabin-teknik.webp",
    serviceSlug: "ozel-metal-imalat",
    kind: "Ölçülü tasarım",
    description:
      "Kapı, pencere ve sandviç panel çatı detayları ölçülendirilmiş özel metal kabin çalışması.",
    content:
      "Üretim öncesi ölçülendirme çalışmasında kabinin toplam genişlik, derinlik ve yüksekliği ile kapı ve pencere boşlukları tanımlandı.",
    material: "Çelik kutu profil ve sandviç panel",
    dimensions: "150 × 186 × 240 cm",
  },
];
export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  serviceSlug: string;
  sections: { title: string; text: string }[];
  faqs: FAQ[];
};
export const articles: Article[] = [
  {
    slug: "demir-bahce-kapisi-secimi",
    title: "Demir Bahçe Kapısı Seçerken Nelere Dikkat Edilmeli?",
    category: "Demir Kapılar",
    excerpt:
      "Ölçü, kullanım, malzeme ve tasarım: doğru kapı seçiminin temel noktaları.",
    image: gate,
    serviceSlug: "bahce-kapisi",
    sections: [
      {
        title: "Önce kullanım ihtiyacınızı belirleyin",
        text: "Yaya geçişi ile araç girişinin gereksinimleri farklıdır. Giriş genişliği, günlük açılma sıklığı ve açılacak kanatların kaplayacağı alanı değerlendirin. Eğimli zemin ve dar girişlerde açılış yönü ayrıca önem kazanır.",
      },
      {
        title: "Ölçü ve bağlantı noktalarını birlikte düşünün",
        text: "Yalnızca açıklığın en ve boy ölçüsü yeterli değildir. Yan duvarların durumu, taşıyıcı direkler ve zemin bağlantıları da kontrol edilmelidir. Teklif için fotoğraf ve yaklaşık ölçü paylaşılabilir; üretim ölçüleri uygulama öncesinde netleştirilmelidir.",
      },
      {
        title: "Yüzey koruması ve bakım",
        text: "Dış mekân metalleri nem ve yağışa maruz kalır. Malzemeye uygun boya veya kaplama seçimi, su biriken detaylardan kaçınma ve düzenli bakım ömrü etkiler. Kaplama hasarları erken fark edilmeli, uygun yöntemle giderilmelidir.",
      },
    ],
    faqs: [
      {
        question: "Elazığ’da özel ölçülü demir kapı için ne hazırlamalıyım?",
        answer:
          "Giriş fotoğrafı, yaklaşık genişlik ve yükseklik, yaya veya araç kullanım bilgisi ve beğendiğiniz model teklif görüşmesini kolaylaştırır.",
      },
    ],
  },
  {
    slug: "metal-merdiven-modelleri",
    title: "Metal Merdiven Modelleri ve Kullanım Alanları",
    category: "Metal Merdivenler",
    excerpt:
      "İç ve dış mekân için merdiven planını belirlerken düşünmeniz gerekenler.",
    image: stairs,
    serviceSlug: "metal-merdiven",
    sections: [
      {
        title: "Düz, dönüşlü ve spiral seçenekler",
        text: "Düz merdivenler doğrudan bir güzergâh sağlar; dönüşlü merdivenler sahanlıklarla yerleşime uyarlanabilir. Spiral modeller sınırlı alanda kullanılabilse de eşya taşıma ve kullanım kolaylığı bakımından farklı gereksinimler doğurur.",
      },
      {
        title: "Güvenlik tasarımın bir parçasıdır",
        text: "Basamak geometrisi, kaymazlık, korkuluk ve aydınlatma birlikte ele alınmalıdır. Taşıyıcı hesapları ve bağlantılar uzman tarafından değerlendirilmelidir. Yangın kaçış merdivenleri genel bir model seçimiyle değil, ilgili mevzuat ve yapı koşullarıyla belirlenir.",
      },
      {
        title: "Dış mekânda malzeme koruması",
        text: "Yağışa açık basamaklarda su tahliyesi ve yüzey tutuşu önemlidir. Korozyona karşı koruma, malzemeye ve çevresel koşullara uygun seçilmeli; bağlantılar düzenli kontrol edilmelidir.",
      },
    ],
    faqs: [
      {
        question: "En az alan kaplayan merdiven her zaman doğru seçim mi?",
        answer:
          "Hayır. Erişim amacı, kullanıcı ihtiyaçları ve güvenlik şartları, yalnızca yer tasarrufundan daha önemlidir.",
      },
    ],
  },
  {
    slug: "demir-celik-korkuluk-farklari",
    title: "Demir Korkuluk ile Çelik Korkuluk Arasındaki Farklar",
    category: "Korkuluklar",
    excerpt:
      "Malzeme adlandırmaları, yüzey seçenekleri ve kullanım koşulları üzerine.",
    image: "/services/korkuluk-sistemleri/dekoratif-ferforje-korkuluk.webp",
    serviceSlug: "korkuluk-sistemleri",
    sections: [
      {
        title: "Günlük dilde demir ve çelik",
        text: "Piyasada “demir korkuluk” olarak anılan pek çok ürün aslında karbon çeliği profillerden üretilir. Çelik, demir esaslı bir alaşımdır. Dolayısıyla yalnızca ürün adına bakarak kesin malzeme farkı çıkarmak doğru değildir.",
      },
      {
        title: "Karbon çeliği ve paslanmaz çelik",
        text: "Karbon çeliği çoğunlukla uygun yüzey korumasına ihtiyaç duyar. Paslanmaz çeliğin korozyon davranışı ise alaşım sınıfına ve ortama bağlıdır; tüm paslanmaz ürünler her ortamda bakım gerektirmez denemez.",
      },
      {
        title: "Seçimde güvenlik ve bakım",
        text: "Malzeme türü kadar yükseklik, dolgu aralıkları ve bağlantı yöntemi önem taşır. İmalatçıdan malzeme bilgisi ve bakım önerilerini isteyin; farklı teklifleri aynı teknik özellikler üzerinden karşılaştırın.",
      },
    ],
    faqs: [
      {
        question: "Paslanmaz çelik hiç paslanmaz mı?",
        answer:
          "Yanlış malzeme sınıfı, yüzey kirlenmesi veya agresif ortamlar korozyona neden olabilir. Uygun sınıf ve bakım önemlidir.",
      },
    ],
  },
  {
    slug: "ozel-olculu-metal-imalat",
    title: "Özel Ölçülü Metal İmalat Süreci Nasıl İşler?",
    category: "Metal İmalat",
    excerpt:
      "Fikrinizi üretilebilir bir talebe dönüştürmek için pratik bir rehber.",
    image: workshop,
    serviceSlug: "ozel-metal-imalat",
    sections: [
      {
        title: "İhtiyacı tarif etmek",
        text: "Ürünün nerede kullanılacağı, ne taşıyacağı ve mevcut alana nasıl yerleşeceği açıkça belirtilmelidir. Referans fotoğraf veya eskiz, beklentiyi anlatmayı kolaylaştırır. Aynı görsel farklı ölçülerde farklı teknik çözümler gerektirebilir.",
      },
      {
        title: "Ölçü ve teknik değerlendirme",
        text: "Yaklaşık ölçüler başlangıçta faydalıdır; kesin ölçüler, bağlantı detayları ve malzeme seçimi daha sonra değerlendirilir. Taşıyıcı ürünlerde hesap ihtiyacı göz ardı edilmemelidir.",
      },
      {
        title: "Teklifin kapsamını netleştirmek",
        text: "Malzeme, yüzey işlemi, taşıma ve montajın teklife dahil olup olmadığını sorun. Termin ve uygulama koşulları karşılıklı görüşmeyle belirlenmelidir. Bu rehber genel bir süreç taslağıdır; işletmeye ait kesin iş akışı vaadi değildir.",
      },
    ],
    faqs: [
      {
        question: "Basit bir çizim yeterli mi?",
        answer:
          "İlk görüşme için yeterli olabilir. Üretim kararı teknik uygunluk ve netleştirilmiş ölçülere bağlıdır.",
      },
    ],
  },
  {
    slug: "dis-mekan-metal-bakimi",
    title: "Dış Mekân Metal Ürünlerinin Bakımı Nasıl Yapılır?",
    category: "Bakım ve Kullanım",
    excerpt:
      "Düzenli temizlik ve yüzey kontrolüyle metal ürünlerinizi koruyun.",
    image: gate,
    serviceSlug: "bahce-kapisi",
    sections: [
      {
        title: "Nazik ve düzenli temizlik",
        text: "Yüzeye uygun yumuşak bez ve hafif temizlik ürünleri kullanın. Aşındırıcı süngerler ve güçlü kimyasallar koruyucu kaplamayı zedeleyebilir. Temizlikten sonra su biriken bölgeleri kurulayın.",
      },
      {
        title: "Yüzey hasarlarını erken fark edin",
        text: "Boya kabarması, çizikler ve pas izleri düzenli olarak kontrol edilmelidir. Onarım yöntemi kaplamaya göre değişir. Geniş korozyon veya bağlantı gevşemesi varsa uzman değerlendirmesi alın.",
      },
      {
        title: "Hareketli parçalar ve bağlantılar",
        text: "Kapı menteşeleri, kilitler ve hareketli mekanizmalar üreticinin bakım önerilerine göre kontrol edilmelidir. Ağır kanatları veya taşıyıcı bağlantıları güvenlik önlemleri olmadan sökmeyin.",
      },
    ],
    faqs: [
      {
        question: "Paslı yüzeyi doğrudan boyamak yeterli mi?",
        answer:
          "Genellikle hayır. Gevşek pas ve hasarlı kaplama uygun şekilde giderilmeli, yüzey hazırlanmalı ve uyumlu koruyucu sistem uygulanmalıdır.",
      },
    ],
  },
  {
    slug: "endustriyel-raf-tezgah-secimi",
    title: "Endüstriyel Raf ve Metal Çalışma Tezgâhı Seçimi",
    category: "Teknik Bilgiler",
    excerpt: "Yük, ergonomi ve çalışma düzenini birlikte değerlendirin.",
    image: storage,
    serviceSlug: "endustriyel-metal-urunler",
    sections: [
      {
        title: "Yük ihtiyacını somutlaştırın",
        text: "Raflarda toplam yük ile raf başına yük ayrı belirtilmelidir. Noktasal yükler, açıklıklar ve bağlantılar kapasiteyi etkiler. Kapasiteyi yalnızca profil kalınlığı veya fotoğraf üzerinden değerlendirmeyin.",
      },
      {
        title: "Çalışma tezgâhında ergonomi",
        text: "Tezgâh yüksekliği yapılan işe ve kullanıcının duruşuna göre seçilmelidir. Hassas montaj ile ağır işlerin çalışma ihtiyaçları farklıdır. Sık kullanılan araçları erişilebilir konumda tutmak gereksiz hareketleri azaltır.",
      },
      {
        title: "Yerleşim ve hareket alanı",
        text: "Koridorlar, acil geçişler ve malzeme taşıma yolları açık kalmalıdır. Servis arabalarında tekerlek seçimi, fren ve denge kullanım zeminiyle birlikte değerlendirilmelidir.",
      },
    ],
    faqs: [
      {
        question: "Özel ölçülü raf için hangi bilgiler gerekir?",
        answer:
          "Alan ölçüleri, raf başına taşınacak yük, ürün boyutları ve kullanım ortamı paylaşılmalıdır.",
      },
    ],
  },
];
