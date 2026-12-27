import type { L } from '../i18n/ui';

export interface Row { when: L; title: L; note?: L; url?: string }

export const member = {
  slug: 'kemal-yilmaz',
  name: 'Kemal Yılmaz',
  role: { en: 'Game developer at CNS Games, maker of Kemplete', tr: 'CNS Games’te oyun geliştirici, Kemplete’nin kurucusu' },
  bio: [
    {
      en: 'I design games, write their code and make their art. At CNS Games I work on Xen’Fonia: Path of Fortune. Under the name Kemplete I make my own games, Candy-a-holic and Ships Over Land.',
      tr: 'Oyun tasarlıyorum, kodunu yazıyorum, görsellerini yapıyorum. CNS Games’te Xen’Fonia: Path of Fortune üzerinde çalışıyorum. Kemplete adıyla da kendi oyunlarımı, Candy-a-holic ve Ships Over Land’i yapıyorum.',
    },
    {
      en: 'Kemal stands for being complete and mature. Put it next to “complete” and you get Kemplete.',
      tr: 'Adım, Kemal, tamama ermişlik ve olgunluk demek. İngilizcedeki “complete” ile yan yana gelince Kemplete oldu.',
    },
    {
      en: 'I also study Management Information Systems in Bandırma, Türkiye, and finish in June 2027. I take care of the side of a game players never see, too: the store page, the playtests, the release plan.',
      tr: 'Bir yandan Bandırma’da Yönetim Bilişim Sistemleri okuyorum, Haziran 2027’de bitiriyorum. Oyunun oyuncuya görünmeyen tarafıyla da ilgileniyorum: mağaza sayfası, oyuncu testleri, çıkış planı.',
    },
  ] as L[],
  experience: [
    { when: { en: 'August 2026 to now', tr: 'Ağustos 2026’dan beri' }, title: { en: 'Game developer, CNS Games', tr: 'Oyun geliştirici, CNS Games' }, note: { en: 'I work on the world map, scenes, menus, 3D and relic art of Xen’Fonia: Path of Fortune, and prepare its Steam page, screenshots and trailer material in English and Turkish.', tr: 'Xen’Fonia: Path of Fortune’un dünya haritası, sahneleri, menüleri, 3D ve kalıntı çizimleri üzerinde çalışıyorum. Steam sayfasını, ekran görüntülerini ve fragman malzemesini İngilizce ve Türkçe hazırlıyorum.' } },
    { when: { en: 'July to August 2026', tr: 'Temmuz - Ağustos 2026' }, title: { en: 'Game developer intern, CNS Games', tr: 'Stajyer oyun geliştirici, CNS Games' }, note: { en: 'I did my university internship here and was hired at the end of it.', tr: 'Üniversite stajımı burada yaptım, staj bitince işe alındım.' } },
    { when: { en: 'May 2026 to now', tr: 'Mayıs 2026’dan beri' }, title: { en: 'Founder, Kemplete', tr: 'Kurucu, Kemplete' }, note: { en: 'Two PC games in Unity, after a run of small browser and mobile prototypes. It started under the name Poppanda Interactive.', tr: 'Küçük tarayıcı ve mobil prototiplerin ardından Unity’de iki bilgisayar oyunu. Poppanda Interactive adıyla başladı.' } },
    { when: { en: 'March 2023 to now', tr: 'Mart 2023’ten beri' }, title: { en: 'Kemlimo on YouTube', tr: 'YouTube’da Kemlimo' }, note: { en: 'Videos about the games industry. The channel has passed 3,000 subscribers and 500,000 views.', tr: 'Oyun sektörü üzerine videolar. Kanal 3.000 aboneyi ve 500.000 izlenmeyi geçti.' }, url: 'https://www.youtube.com/@kemlimo' },
    { when: { en: 'March to September 2025', tr: 'Mart - Eylül 2025' }, title: { en: 'Core team and social media, GDG on Campus Bandırma', tr: 'Çekirdek ekip ve sosyal medya, GDG on Campus Bandırma' }, note: { en: 'I ran the community’s social media and led filming, editing and publishing for Bandırma GameJam.', tr: 'Topluluğun sosyal medyasını yönettim, Bandırma GameJam’in çekim, kurgu ve yayın işlerini yürüttüm.' } },
    { when: { en: 'Summers of 2024 and 2025', tr: '2024 ve 2025 yazı' }, title: { en: 'Crew lead, Work & Travel, York Beach, Maine', tr: 'Ekip lideri, Work & Travel, York Beach, Maine' }, note: { en: 'Two seasons in the USA with a team from many countries, working in English.', tr: 'ABD’de iki sezon, farklı ülkelerden insanlarla kurulu bir ekipte İngilizce çalıştım.' } },
  ] as Row[],
  education: [
    { when: { en: '2023 to June 2027', tr: '2023 - Haziran 2027' }, title: { en: 'Management Information Systems, Bandırma Onyedi Eylül University', tr: 'Yönetim Bilişim Sistemleri, Bandırma Onyedi Eylül Üniversitesi' }, note: { en: 'Databases, data mining, web and mobile programming, cyber security, graphic design. For the project OptiForge, an AI-supported design platform for car parts, I wrote the project document and the roadmap.', tr: 'Veritabanı, veri madenciliği, web ve mobil programlama, siber güvenlik, grafik tasarım. Otomobil parçaları için yapay zekâ destekli tasarım platformu OptiForge’un proje belgesini ve yol haritasını yazdım.' } },
  ] as Row[],
  tools: 'Unity, C#, Blender, Adobe Creative Cloud, TypeScript, Three.js, Python, SQL, PHP',
  languages: { en: 'Turkish (native), English (professional), Spanish (beginner)', tr: 'Türkçe (ana dil), İngilizce (profesyonel), İspanyolca (başlangıç)' },
  interests: { en: 'Aviation, cinematography, 3D printing, football, fitness', tr: 'Havacılık, sinematografi, 3D baskı, futbol, spor' },
  links: [
    ['LinkedIn', 'https://www.linkedin.com/in/kemal-yilmaz-6040bb225/'],
    ['GitHub', 'https://github.com/kemylmaz'],
    ['YouTube', 'https://www.youtube.com/@kemlimo'],
    ['itch.io', 'https://kemylmaz.itch.io/'],
    ['ArtStation', 'https://www.artstation.com/kemylmaz'],
    ['X', 'https://x.com/yilmazkikemal'],
  ] as [string, string][],
  cv: '/cv/Kemal_Yilmaz_CV.pdf',
};

export interface Competition { place?: L; name: string; when: L; made: L; url?: string }
export const competitions: Competition[] = [
  {
    place: { en: '1st place', tr: '1.’lik' },
    name: 'Turkish Cargo Fly Up 3',
    when: { en: 'November 2026', tr: 'Kasım 2026' },
    made: { en: 'An air cargo case solved in three days with team Flow Up. I led the modelling and code.', tr: 'Flow Up takımıyla üç günde çözülen bir hava kargo vakası. Modelleme ve kod bendeydi.' },
  },
  {
    place: { en: '3rd place', tr: '3.’lük' },
    name: 'BANÜ AppJam',
    when: { en: 'December 2025', tr: 'Aralık 2025' },
    made: { en: 'LovHealth, an app that calls for help during a heart attack. I did the interface and the prototype.', tr: 'LovHealth, kalp krizinde yardım çağıran bir uygulama. Arayüz ve prototip bendeydi.' },
  },
  {
    name: 'COSMOPOL Hackathon',
    when: { en: 'December 2026', tr: 'Aralık 2026' },
    made: { en: 'Bitince Okut: one QR code on a label opens three screens, for the buyer, the producer and the label maker. I did the interface, the map and the Android app.', tr: 'Bitince Okut: etiketteki tek QR kod tüketici, üretici ve etiket firması için üç ayrı ekran açıyor. Arayüz, harita ve Android uygulaması bendeydi.' },
  },
  {
    name: 'EBST Hackathon',
    when: { en: 'May 2026', tr: 'Mayıs 2026' },
    made: { en: 'Yanındayım, an earthquake app that keeps working when the network doesn’t. Built in 40 hours.', tr: 'Yanındayım, şebeke çökünce de çalışan bir deprem uygulaması. 40 saatte yapıldı.' },
    url: 'https://github.com/kemylmaz/Yanindayim',
  },
];
