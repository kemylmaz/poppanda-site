import type { L } from '../i18n/ui';

export interface Flagship {
  slug: string;
  title: string;
  full: string;
  line: L;
  text: L;
  developer: string;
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
    title: 'Xen’Fonia',
    full: 'Xen’Fonia: Path of Fortune',
    line: { en: 'Trade, pack the cart, roll the dice', tr: 'Pazarlık et, arabayı doldur, zarı at' },
    text: {
      en: 'Haggle over a chest of incense, then turn a honey jar sideways to make room in your cart. Lead a trading caravan from city to city, build your deck and roll for damage in this single-player roguelite.',
      tr: 'Tütsü sandığını pazarlıkla ucuza kap. Bal kavanozunu yan çevirirsen sandık da arabaya sığar. Bu tek oyunculu roguelite’ta kervanını pazardan pazara sür, desteni kur ve hasar için zar at.',
    },
    developer: 'CNS Games',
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

export interface Small {
  slug: string;
  title: string;
  former?: string;
  line: L;
  text: L[];
  engine: string;
  accent: string;
  icon?: string;
  play?: string;
}

export const small: Small[] = [
  {
    slug: 'pattern-rescue',
    title: 'Pattern Rescue',
    line: { en: 'Wash a path through the dust. You only get to walk it once.', tr: 'Tozun içinden bir yol aç. O yoldan yalnızca bir kez geçebilirsin.' },
    text: [
      { en: 'Drag from the brush to wash a path across a dusty rug and the character follows it to the star. Every tile you clean costs a drop of water, and a cleaned tile can never be used again, so your own trail turns into the wall you have to plan around.', tr: 'Fırçadan sürükleyerek tozlu halıda bir yol aç; karakter o yolu takip edip yıldıza gider. Temizlediğin her kare bir damla su harcar ve bir daha kullanılamaz, yani kendi izin etrafından planlaman gereken duvara dönüşür.' },
      { en: 'Thirty levels, and the difficulty is measured rather than guessed. A search tool scores candidate boards on how many shortest routes they have, because one route means the player has to find that line and not merely a line, and only boards with one or two survive. From level sixteen the rug hides gems that must be washed before the star will open; those levels are proved by a solver that plays under the real rules, since a route that never reuses a cell is not something a distance estimate can promise.', tr: 'Otuz bölüm, ve zorluk tahminle değil ölçümle ayarlandı. Bir arama aracı aday tahtaları kaç tane en kısa rotaya sahip olduklarına göre eliyor: tek rota, oyuncunun herhangi bir yolu değil o yolu bulması demek. Yalnızca bir ya da iki rotası olanlar kalıyor. On altıncı bölümden sonra halı, yıldız açılmadan yıkanması gereken mücevherler saklıyor; o bölümler gerçek kuralla oynayan bir çözücüyle kanıtlanıyor, çünkü hiçbir kareyi tekrar kullanmayan bir rotayı mesafe hesabı vaat edemez.' },
    ],
    engine: 'Unity',
    accent: '#5CBDEA',
    icon: '/media/games/pattern-rescue-icon-v2.webp',
    play: '/play/pattern-rescue/',
  },
  {
    slug: 'minibus-match',
    title: 'Minibus Match',
    line: { en: 'Read the seat order. Park the ones who do not fit.', tr: 'Koltuk sırasını oku. Sığmayanları durakta beklet.' },
    text: [
      { en: 'Tap the passenger at the front of a queue and send them to the minibus. The bus shows which colours it wants and the order it wants them in, so anyone who does not fit waits at the four-slot stop instead. Fill the stop and you are stuck.', tr: 'Kuyruğun önündeki yolcuya dokun ve minibüse gönder. Minibüs hangi renkleri hangi sırayla istediğini gösteriyor; sıraya uymayan durakta bekliyor. Dört kişilik durak dolarsa tıkanırsın.' },
      { en: 'The first of a prototype series, built in a few days. Difficulty is measured rather than guessed: every level is played thousands of times by a bot that taps at random and by one that reads the seat order, and a level only ships when the second one wins far more often than the first.', tr: 'Prototip serisinin ilki, birkaç günde yapıldı. Zorluk tahminle değil ölçümle ayarlandı: her bölüm, rastgele dokunan bir bot ve koltuk sırasını okuyan bir bot tarafından binlerce kez oynanıyor. Bölüm ancak ikincisi belirgin biçimde daha çok kazanıyorsa yayınlanıyor.' },
    ],
    engine: 'Unity',
    accent: '#F7B21B',
    icon: '/media/games/minibus-match-icon.webp',
    play: '/play/minibus-match/',
  },
  {
    slug: 'meat-and-eat',
    title: 'Meat & Eat',
    former: 'Shawarma Tycoon',
    line: { en: 'Run a shawarma shop until the queue runs you.', tr: 'Sıra seni yönetmeye başlayana kadar bir dürümcü işlet.' },
    text: [
      { en: 'Cook, cut and serve every order yourself. Then hire staff, run belts between the machines and upgrade the shop until it works without you. Ignore the queue and it costs you. The street remembers.', tr: 'Her siparişi önce sen pişir, kes ve ver. Sonra işçi al, makineler arasına bant kur, dükkânı sensiz dönecek hale getir. Sırayı görmezden gelirsen bedeli olur. Sokak bunu hatırlıyor.' },
    ],
    engine: 'Unity',
    accent: '#F26722',
    icon: '/media/games/meat-and-eat-icon.webp',
    play: '/play/meat-and-eat/',
  },
  {
    slug: 'minibus-tycoon',
    title: 'All Aboard!',
    line: { en: 'Drive the route yourself, then hire someone who drives it better.', tr: 'Hattı önce sen sür, sonra senden iyi sürecek birini işe al.' },
    text: [
      { en: 'Drive your own minibus line with WASD. Keep the passengers happy, keep the money coming and handle whatever the day throws at you. Upgrade the terminal, hire drivers and climb through three tiers of minibus.', tr: 'Kendi minibüs hattını WASD ile sür. Yolcuyu memnun et, parayı kazan, günün getirdiğiyle başa çık. Terminali geliştir, şoför al ve üç minibüs seviyesini tırman.' },
    ],
    engine: 'Unity',
    accent: '#F7C51E',
    icon: '/media/games/minibus-tycoon-icon.webp',
    play: 'https://game.poppanda.net',
  },
  {
    slug: 'wash-and-roll',
    title: 'Wash & Roll',
    line: { en: 'Scrub the dirt away and watch the colour come back.', tr: 'Kiri ov, altından çıkan rengi izle.' },
    text: [
      { en: 'Take the rug off the truck and scrub it until the pattern shows through, then dry it, roll it and hand it to the customer. Ten days, a wallet that carries over, and upgrades that shave seconds off every step. Every couple of shifts the shop itself gets a visible facelift.', tr: 'Halıyı kamyondan al, deseni ortaya çıkana kadar ov; sonra kurut, sar ve müşteriye ver. On gün, günler arası taşınan bir cüzdan ve her adımdan saniye kırpan yükseltmeler. Birkaç vardiyada bir dükkânın kendisi gözle görülür şekilde yenileniyor.' },
    ],
    engine: 'Three.js',
    accent: '#D83A8D',
    icon: '/media/games/wash-and-roll-icon-v2.webp',
    play: 'https://wash-and-roll.poppanda.net',
  },
  {
    slug: 'brew-n-draw',
    title: 'Brew N’ Draw',
    line: { en: 'A cosy café where the hard part is getting the face right.', tr: 'Zor kısmı yüzü doğru çizmek olan sıcak bir kafe.' },
    text: [
      { en: 'Run a cosy café. Boil, steep and serve every order by hand, in the right glass. Draw portraits for your signature customers and fill the book your grandfather left behind. Keep the online shop stocked, because your rating decides the tips.', tr: 'Sıcak bir kafe işlet. Her siparişi elinle kaynat, demle ve doğru bardakla ver. İmza müşterilerin portresini çiz, büyükbabandan kalan defteri doldur. Online dükkânın stoğunu takip et, çünkü puanın bahşişini belirler.' },
    ],
    engine: 'Unity',
    accent: '#2B2170',
  },
  {
    slug: 'mayor-of-medieval',
    title: 'Mayor of Medieval',
    line: { en: 'Chop wood by hand until you never have to chop wood again.', tr: 'Bir daha odun kesmek zorunda kalmayana kadar elinle odun kes.' },
    text: [
      { en: 'Gather wood and stone by hand, then automate it and hire workers. Farm, fish, raise animals and put up the mill, the brewery and the inn. Push far enough and the smithy starts turning out fighters.', tr: 'Odunu ve taşı önce elinle topla, sonra otomasyona çevir ve işçi al. Tarla kur, balık tut, hayvan besle; değirmeni, bira hanesini ve hanı dik. Yeterince ilerlersen demirci savaşçı üretmeye başlar.' },
    ],
    engine: 'Unity',
    accent: '#7A5CC4',
  },
];
