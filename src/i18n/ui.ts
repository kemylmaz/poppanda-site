export type Lang = 'en' | 'tr';
export type L = Record<Lang, string>;
export const langs: Lang[] = ['en', 'tr'];

const ui = {
  skip: { en: 'Skip to content', tr: 'İçeriğe geç' },
  nav: { en: 'Main', tr: 'Ana menü' },
  home: { en: 'Home', tr: 'Ana sayfa' },
  games: { en: 'Games', tr: 'Oyunlar' },
  members: { en: 'Members', tr: 'Üyeler' },
  dark: { en: 'Dark mode', tr: 'Karanlık mod' },
  language: { en: 'Language', tr: 'Dil' },
  homeTitle: { en: 'Indie game studio', tr: 'Indie game studio' },
  steam: { en: 'Wishlist on Steam', tr: 'Steam’de istek listesine ekle' },
  steamSoon: { en: 'Steam page in preparation', tr: 'Steam sayfası hazırlanıyor' },
  more: { en: 'See the game', tr: 'Oyuna bak' },
  gamesLead: { en: 'Three PC games, all in the making.', tr: 'Üç bilgisayar oyunu, üçü de yapım aşamasında.' },
  compTitle: { en: 'Competitions', tr: 'Yarışmalar' },
  developer: { en: 'Developer', tr: 'Geliştirici' },
  myPart: { en: 'Kemal’s part', tr: 'Kemal’in işi' },
  genre: { en: 'Genre', tr: 'Tür' },
  players: { en: 'Players', tr: 'Oyuncu' },
  release: { en: 'Release', tr: 'Çıkış' },
  media: { en: 'Video and screenshots', tr: 'Video ve ekran görüntüleri' },
  video: { en: 'Video', tr: 'Video' },
  shot: { en: 'Screenshot', tr: 'Ekran görüntüsü' },
  pause: { en: 'Pause video', tr: 'Videoyu durdur' },
  resume: { en: 'Play video', tr: 'Videoyu oynat' },
  allGames: { en: 'All games', tr: 'Tüm oyunlar' },
  experience: { en: 'Experience', tr: 'Deneyim' },
  education: { en: 'Education', tr: 'Eğitim' },
  tools: { en: 'Tools', tr: 'Araçlar' },
  languages: { en: 'Languages', tr: 'Diller' },
  interests: { en: 'Interests', tr: 'İlgi alanları' },
  also: { en: 'Skills', tr: 'Beceriler' },
  works: { en: 'Games', tr: 'Oyunlar' },
  cv: { en: 'Download CV (PDF)', tr: 'CV’yi indir (PDF)' },
  write: { en: 'Write to me', tr: 'Bana yaz' },
  contactTitle: { en: 'Send a message', tr: 'Mesaj gönder' },
  fullName: { en: 'Full name', tr: 'Ad soyad' },
  email: { en: 'Email', tr: 'E-posta' },
  phone: { en: 'Phone', tr: 'Telefon' },
  optional: { en: '(optional)', tr: '(isteğe bağlı)' },
  message: { en: 'Message', tr: 'Mesaj' },
  send: { en: 'Send', tr: 'Gönder' },
  sending: { en: 'Sending', tr: 'Gönderiliyor' },
  contactUse: { en: 'Your details are only used to answer you.', tr: 'Bilgilerin yalnızca sana cevap yazmak için kullanılır.' },
  contactSent: { en: 'Your message has been sent. The answer will come to your email.', tr: 'Mesajın gönderildi. Cevap e-posta adresine gelecek.' },
  contactFailed: { en: 'The message was not sent. Check your email address and try again in a minute.', tr: 'Mesaj gönderilemedi. E-posta adresini kontrol edip bir dakika sonra yeniden dene.' },
  notFound: { en: 'This page doesn’t exist', tr: 'Böyle bir sayfa yok' },
  notFoundLead: { en: 'It may have moved when the site was rebuilt.', tr: 'Site yenilenirken taşınmış olabilir.' },
} satisfies Record<string, L>;

export const t = (lang: Lang) => (key: keyof typeof ui) => ui[key][lang];

/** `/games` -> `/tr/games/` */
export function href(path: string, lang: Lang): string {
  const p = (lang === 'tr' ? '/tr' : '') + path;
  return p.endsWith('/') ? p : `${p}/`;
}
