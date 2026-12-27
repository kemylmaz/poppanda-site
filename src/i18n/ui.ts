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
  homeTitle: { en: 'PC games by Kemal Yılmaz', tr: 'Kemal Yılmaz’dan bilgisayar oyunları' },
  homeLead: {
    en: 'Kemal plus “complete” makes Kemplete. These are the games I’m working on.',
    tr: 'Kemal ile “complete” birleşince Kemplete oldu. Üzerinde çalıştığım oyunlar bunlar.',
  },
  steam: { en: 'Wishlist on Steam', tr: 'Steam’de istek listesine ekle' },
  steamSoon: { en: 'Steam page in preparation', tr: 'Steam sayfası hazırlanıyor' },
  more: { en: 'See the game', tr: 'Oyuna bak' },
  play: { en: 'Play in the browser', tr: 'Tarayıcıda oyna' },
  playShort: { en: 'Play', tr: 'Oyna' },
  smallTitle: { en: 'Small games', tr: 'Küçük oyunlar' },
  smallLead: {
    en: 'Prototypes built in days or weeks. Most of them run in the browser.',
    tr: 'Günler ya da haftalar içinde yaptığım prototipler. Çoğu tarayıcıda açılıyor.',
  },
  compTitle: { en: 'Competitions', tr: 'Yarışmalar' },
  gamesLead: {
    en: 'Three PC games in the making, and the small ones that came along the way.',
    tr: 'Yapım aşamasında üç bilgisayar oyunu ve yol üstünde çıkan küçükler.',
  },
  pc: { en: 'PC games', tr: 'Bilgisayar oyunları' },
  developer: { en: 'Developer', tr: 'Geliştirici' },
  myPart: { en: 'Kemal’s part', tr: 'Kemal’in işi' },
  genre: { en: 'Genre', tr: 'Tür' },
  players: { en: 'Players', tr: 'Oyuncu' },
  release: { en: 'Release', tr: 'Çıkış' },
  engine: { en: 'Made with', tr: 'Motor' },
  formerly: { en: 'Formerly', tr: 'Eski adı' },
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
  works: { en: 'Games', tr: 'Oyunlar' },
  cv: { en: 'Download CV (PDF)', tr: 'CV’yi indir (PDF)' },
  write: { en: 'Write to me', tr: 'Bana yaz' },
  elsewhere: { en: 'Elsewhere', tr: 'Başka yerlerde' },
  notFound: { en: 'This page doesn’t exist', tr: 'Böyle bir sayfa yok' },
  notFoundLead: { en: 'It may have moved when the site was rebuilt.', tr: 'Site yenilenirken taşınmış olabilir.' },
} satisfies Record<string, L>;

export const t = (lang: Lang) => (key: keyof typeof ui) => ui[key][lang];

/** `/games` -> `/tr/games/` */
export function href(path: string, lang: Lang): string {
  const p = (lang === 'tr' ? '/tr' : '') + path;
  return p.endsWith('/') ? p : `${p}/`;
}
