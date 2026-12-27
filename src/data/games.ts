import type { L } from '../i18n/ui';

export interface Flagship {
  slug: string;
  title: string;
  full: string;
  line: L;
  text: L;
  developer: string;
  /** made at another studio: its name stands beside the title */
  guest?: true;
  part: L;
  genre: L;
  players: L;
  release: L;
  steam?: string;
  accent: string;
  shots: { n: number; alt: L }[];
  features: { shot: number; title: L; text: L }[];
}

export const flagships: Flagship[] = [
  {
    slug: 'xenfonia',
    title: 'Xen’Fonia: Path of Fortune',
    full: 'Xen’Fonia: Path of Fortune',
    line: { en: 'Trade, pack the cart, roll the dice', tr: 'Pazarlık et, arabayı doldur, zarı at' },
    text: {
      en: 'Haggle over a chest of incense, then turn a honey jar sideways to make room in your cart. Lead a trading caravan from city to city, build your deck and roll for damage in this single-player roguelite.',
      tr: 'Tütsü sandığını pazarlıkla ucuza kap. Bal kavanozunu yan çevirirsen sandık da arabaya sığar. Bu tek oyunculu roguelite’ta kervanını pazardan pazara sür, desteni kur ve hasar için zar at.',
    },
    developer: 'CNS Games',
    guest: true,
    part: { en: 'World map, scenes, menus, 3D and relic art, Steam page', tr: 'Dünya haritası, sahneler, menüler, 3D ve kalıntı çizimleri, Steam sayfası' },
    genre: { en: 'Trading, deckbuilding, roguelite', tr: 'Ticaret, deste kurma, roguelite' },
    players: { en: 'Single-player', tr: 'Tek oyunculu' },
    release: { en: 'Coming soon', tr: 'Yakında' },
    steam: 'https://store.steampowered.com/app/5265450/',
    accent: '#C08A2B',
    shots: [
      { n: 1, alt: { en: 'Two dice are thrown at a Tower Guard', tr: 'Kule Muhafızı’na iki zar atılıyor' } },
      { n: 2, alt: { en: 'A caravan grid with every cell filled', tr: 'Bütün hücreleri dolu bir kervan' } },
      { n: 3, alt: { en: 'The road out of a clay-brick city', tr: 'Kerpiç bir şehirden çıkan yol' } },
      { n: 4, alt: { en: 'Haggling over a rug', tr: 'Bir halı için pazarlık' } },
      { n: 5, alt: { en: 'A fight with two wolves in the forest', tr: 'Ormanda iki kurtla dövüş' } },
      { n: 6, alt: { en: 'The world map with its cities', tr: 'Şehirleriyle dünya haritası' } },
      { n: 8, alt: { en: 'A story event at the Celestial Spine', tr: 'Tanrı Sırtı’nda bir hikâye olayı' } },
      { n: 9, alt: { en: 'The same kind of road in winter', tr: 'Kışın yol' } },
    ],
    features: [
      {
        shot: 2,
        title: { en: 'Room for one more?', tr: 'Bir tane daha sığar mı?' },
        text: {
          en: 'More than 60 trade goods compete for space on the cart, each with its own shape. Turn the rug, slide the honey over, close the last gap with grain. A heavy load lets your enemies strike first.',
          tr: 'Altmıştan fazla mal arabada yer kapmak için yarışıyor, her birinin şekli başka. Halıyı çevir, balı kaydır, son boşluğu tahılla kapat. Yük ağırlaştıkça ilk darbeyi sen yiyebilirsin.',
        },
      },
      {
        shot: 5,
        title: { en: 'Read the wolves', tr: 'Kurtların niyeti belli' },
        text: {
          en: 'One wolf is about to bite for 4, the other for 2. Check what they intend, drag a card onto your target and let the dice decide how hard it hits.',
          tr: 'Kurtlardan biri 4 vuracak, öbürü 2. Niyetlerine bak, kartını hedefinin üstüne sürükle, ne kadar vuracağına zar karar versin.',
        },
      },
      {
        shot: 6,
        title: { en: 'Where will the jade sell?', tr: 'Bu mal nerede para eder?' },
        text: {
          en: 'Pick your next market from 20 cities across 10 regions. Rumours at the inn tell you what will be dear, and some of them are wrong.',
          tr: 'Sıradaki pazarını 10 bölgeye yayılmış 20 şehirden seç. Handaki söylentiler neyin pahalanacağını söyler, bazıları yanlıştır.',
        },
      },
    ],
  },
  {
    slug: 'candy-a-holic',
    title: 'Candy-a-holic',
    full: 'Candy-a-holic',
    line: { en: 'Fight the queue at night, cook the cure by day', tr: 'Gece kuyrukla dövüş, gündüz ilacı pişir' },
    text: {
      en: 'The bowl said “Please take one”. You took the bowl. Now the whole town is stuck in its Halloween costumes and the dead are queueing for what you owe. Fight them off with candy weapons at night, cook the cure by day.',
      tr: 'Kâsede “Lütfen bir tane alın” yazıyordu. Sen kâseyi aldın. Şimdi bütün kasaba kostümünün içinde kaldı, ölüler de alacakları için kuyrukta. Gece şeker silahlarınla öde, gündüz ilacı pişir.',
    },
    developer: 'Kemplete',
    part: { en: 'Design, code, art direction', tr: 'Tasarım, kod, sanat yönetimi' },
    genre: { en: 'Survivors-like, candy shop', tr: 'Survivors tarzı, şekerci dükkânı' },
    players: { en: 'Single-player', tr: 'Tek oyunculu' },
    release: { en: 'Early 2027', tr: '2027 başı' },
    steam: 'https://store.steampowered.com/app/5732190/',
    accent: '#7D9C2A',
    shots: [
      { n: 1, alt: { en: 'A ring of sugar catches a crowd', tr: 'Şekerden bir halka kalabalığı yakalıyor' } },
      { n: 2, alt: { en: 'A pigeon orders two fizzy bars', tr: 'Bir güvercin iki gazlı şeker istiyor' } },
      { n: 3, alt: { en: 'The candied crowd breaks', tr: 'Şekere dönen kalabalık kırılıyor' } },
      { n: 4, alt: { en: 'Pulling taffy on the hook', tr: 'Kancada şeker çekme' } },
      { n: 5, alt: { en: 'A street full of skeletons', tr: 'İskelet dolu bir sokak' } },
      { n: 6, alt: { en: 'A served customer leaves a card', tr: 'Memnun müşteri bir kart bırakıyor' } },
      { n: 7, alt: { en: 'A golden ring on a purple world', tr: 'Mor bir dünyada altın rengi halka' } },
    ],
    features: [
      {
        shot: 5,
        title: { en: 'A small round world, a very large queue', tr: 'Küçük yuvarlak bir dünya, çok uzun bir kuyruk' },
        text: {
          en: 'You walk, your weapons fire on their own. Candy canes, licorice whips, bubble gum and mint blades: every hit is a payment. Forty nights, five worlds.',
          tr: 'Sen yürürsün, silahların kendiliğinden ateş eder. Baston şekerler, meyan kökü kırbaçları, sakızlar, nane bıçakları: her vuruş bir ödeme. Kırk gece, beş dünya.',
        },
      },
      {
        shot: 1,
        title: { en: 'Draw a line in sugar', tr: 'Şekerle bir çizgi çek' },
        text: {
          en: 'Hold the button and the night slows down. An open line burns and sticks. Close the ring and everyone inside turns to candy. Then they break.',
          tr: 'Tuşa basılı tut, gece yavaşlar. Açık kalan çizgi yakar ve yapışır. Halkayı kapatırsan içindeki herkes şekere döner. Sonra kırılır.',
        },
      },
      {
        shot: 2,
        title: { en: 'In the morning somebody rings the bell', tr: 'Sabah biri zili çalar' },
        text: {
          en: 'Read the thermometer, pull the taffy, pour the moulds, tie the box. Every neighbour has a story, and on the fifth visit they bring you something.',
          tr: 'Termometreyi oku, şekeri çek, kalıba dök, kutuyu bağla. Her komşunun bir hikâyesi var, beşinci gelişinde sana bir şey getirir.',
        },
      },
    ],
  },
  {
    slug: 'ships-over-land',
    title: 'Ships Over Land',
    full: 'Ships Over Land',
    line: { en: 'Haul a fleet over a hill with your friends', tr: 'Arkadaşlarınla bir donanmayı tepeden aşır' },
    text: {
      en: 'It is 1453 and a chain shuts the harbour, so the fleet goes over the hill instead. Fell trees, lay a slipway and haul 72 ships to the beat of a drum. Hire hands and oxen, put out fires, and bridge the Golden Horn.',
      tr: 'Yıl 1453, limanın ağzı zincirle kapalı; donanma da tepenin üstünden gidiyor. Ağaç kes, kızak yolu döşe, 72 gemiyi davulun ritmiyle çek. İşçi ve öküz tut, yangın söndür, Haliç’e köprü kur.',
    },
    developer: 'Ships Over Land Team',
    part: { en: 'Design, code, art direction', tr: 'Tasarım, kod, sanat yönetimi' },
    genre: { en: 'Co-op building and hauling', tr: 'Ortak inşa ve çekme oyunu' },
    players: { en: '1 to 4, online co-op', tr: '1-4 kişi, çevrimiçi ortak oyun' },
    release: { en: 'In development', tr: 'Geliştiriliyor' },
    accent: '#B3261E',
    shots: [
      { n: 1, alt: { en: 'A galley on the slipway over the hill', tr: 'Tepedeki kızak yolunda bir kadırga' } },
      { n: 2, alt: { en: 'Pulling to the beat with arrows', tr: 'Okları ritimde basarak çekme' } },
      { n: 3, alt: { en: 'Four players and oxen at the ropes', tr: 'Halatlarda dört oyuncu ve öküzler' } },
      { n: 4, alt: { en: 'Nailing the slipway down', tr: 'Kızak yolunu çivileme' } },
      { n: 5, alt: { en: 'The camp by the shore', tr: 'Kıyıdaki ordugâh' } },
      { n: 6, alt: { en: 'A ship in the rain, the city behind it', tr: 'Yağmurda bir gemi, arkasında şehir' } },
      { n: 7, alt: { en: 'Rowing a raft towards the bridge', tr: 'Köprüye doğru kürek çekilen sal' } },
      { n: 9, alt: { en: 'The fleet and the bridge on the Golden Horn', tr: 'Haliç’te donanma ve köprü' } },
    ],
    features: [
      {
        shot: 3,
        title: { en: 'Pull together', tr: 'Birlikte çek' },
        text: {
          en: 'Take the rope and answer the drum. Hit the arrows in step and the ship flies up the hill. Miss too many and it rolls back with everybody watching.',
          tr: 'Halatı tut, davula uy. Okları ritimde basarsan gemi tepeye uçar gibi çıkar. Çok kaçırırsan herkesin gözü önünde geri kayar.',
        },
      },
      {
        shot: 4,
        title: { en: 'Build the road', tr: 'Yolu döşe' },
        text: {
          en: 'Fell the trees in the way, carry the logs, lay them down and drive in the pegs. Twelve stretches lead from the beach over the hill to the water.',
          tr: 'Yolun üstündeki ağaçları kes, kütükleri taşı, diz, kazıklarını çak. Kumsaldan tepenin öbür yanındaki suya on iki parça yol var.',
        },
      },
      {
        shot: 9,
        title: { en: 'Bridge the Golden Horn', tr: 'Haliç’e köprü kur' },
        text: {
          en: 'Lash casks together and row the bridge out piece by piece. The city sends fire ships at night, so load the guns. The look follows Matrakçı Nasuh’s view of Istanbul from 1537.',
          tr: 'Fıçıları birbirine bağla, köprüyü parça parça kürekle götür. Şehir geceleri ateş kayığı yolluyor, topları doldur. Çizimlerin kaynağı Matrakçı Nasuh’un 1537 tarihli İstanbul minyatürü.',
        },
      },
    ],
  },
];
