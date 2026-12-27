import type { L } from '../i18n/ui';

export interface Row { when: L; title: L; note?: L; url?: string }

export const member = {
  name: 'Kemal Yılmaz',
  role: { en: 'Game developer at CNS Games, maker of Kemplete', tr: 'CNS Games’te oyun geliştirici, Kemplete’nin kurucusu' },
  bio: [
    {
      en: 'I design games, write their code and make their art. I also study Management Information Systems in Bandırma, Türkiye, and finish in June 2027.',
      tr: 'Oyun tasarlıyorum, kodunu yazıyorum, görsellerini yapıyorum. Bir yandan Bandırma’da Yönetim Bilişim Sistemleri okuyorum, Haziran 2027’de bitiriyorum.',
    },
    {
      en: 'My name, Kemal, stands for being complete and mature. Put it next to “complete” and you get Kemplete, the name on my own games.',
      tr: 'Adım, Kemal, tamama ermişlik ve olgunluk demek. İngilizcedeki “complete” ile yan yana gelince Kemplete oldu. Kendi oyunlarımı bu adla çıkarıyorum.',
    },
  ] as L[],
  experience: [
    { when: { en: 'August 2026 to now', tr: 'Ağustos 2026’dan beri' }, title: { en: 'Game developer, CNS Games', tr: 'Oyun geliştirici, CNS Games' }, note: { en: 'Xen’Fonia: Path of Fortune', tr: 'Xen’Fonia: Path of Fortune' } },
    { when: { en: 'July to August 2026', tr: 'Temmuz - Ağustos 2026' }, title: { en: 'Game developer intern, CNS Games', tr: 'Stajyer oyun geliştirici, CNS Games' } },
    { when: { en: 'May 2026 to now', tr: 'Mayıs 2026’dan beri' }, title: { en: 'Founder, Kemplete', tr: 'Kurucu, Kemplete' }, note: { en: 'Started as Poppanda Interactive', tr: 'Poppanda Interactive adıyla başladı' } },
    { when: { en: 'March 2023 to now', tr: 'Mart 2023’ten beri' }, title: { en: 'Kemlimo on YouTube', tr: 'YouTube’da Kemlimo' }, note: { en: 'Videos about the games industry, more than 3,000 subscribers', tr: 'Oyun sektörü üzerine videolar, 3.000’den fazla abone' }, url: 'https://www.youtube.com/@kemlimo' },
    { when: { en: 'March to September 2025', tr: 'Mart - Eylül 2025' }, title: { en: 'Core team and social media, GDG on Campus Bandırma', tr: 'Çekirdek ekip ve sosyal medya, GDG on Campus Bandırma' } },
    { when: { en: 'Summers of 2024 and 2025', tr: '2024 ve 2025 yazı' }, title: { en: 'Crew lead, Work & Travel, York Beach, Maine', tr: 'Ekip lideri, Work & Travel, York Beach, Maine' } },
  ] as Row[],
  education: [
    { when: { en: '2023 to June 2027', tr: '2023 - Haziran 2027' }, title: { en: 'Management Information Systems, Bandırma Onyedi Eylül University', tr: 'Yönetim Bilişim Sistemleri, Bandırma Onyedi Eylül Üniversitesi' } },
  ] as Row[],
  tools: 'Unity, C#, Blender, Adobe Creative Cloud, TypeScript, Three.js, Python, SQL, PHP',
  languages: { en: 'Turkish (native), English (professional), Spanish (beginner)', tr: 'Türkçe (ana dil), İngilizce (profesyonel), İspanyolca (başlangıç)' },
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
