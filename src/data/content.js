/** Marketing content blocks. Every claim here must stay accurate for Nexus4kTV. */

export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from many leagues', text: 'Domestic leagues, cup ties and international breaks, with kick-off times in the guide long before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL nights', text: 'League networks plus one channel per game, so a single fixture stays easy to find even on a packed evening.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Grand prix and fight cards', text: 'Race weekends, pit-lane feeds, boxing cards and MMA events are grouped apart for the days they run.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'Fresh releases and old favourites across 200,000+ VOD titles, each shown with a poster, a rating and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series split by season', text: 'Every show is cut into seasons and episodes. Begin at the pilot, or continue from last night’s cliffhanger.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf for 4K', text: 'Ultra HD channels and titles share a group, with Full HD copies next to them for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News that never signs off', text: 'National and international channels on air all day, from the morning bulletin to breaking stories late at night.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Big networks, local stations', text: 'Major US networks and their regional affiliates sorted by city, each with what is on now and what comes next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, cooking and music', text: 'Travel, food, reality and music channels for the evenings when no match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoon and kids’ networks live in their own groups, and many player apps can lock the adult sections away.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and family-friendly titles in the VOD shelves, ready for a Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful when a household speaks two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Want to look first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Send it on WhatsApp', text: 'Your pick opens as a finished message. Once the payment is agreed, your [login details](/support/getting-started/#login-details) come back in that chat.', href: '/order/', cta: 'Use the order form' },
  { n: 3, title: 'Add a player, press play', text: 'Open the [guide for your screen](/installation/), enter the login and the channel list fills in. Someone is on WhatsApp if a step goes wrong.', href: '/installation/', cta: 'Find your guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'n4-01': [1920, 952], 'n4-02': [1920, 951], 'n4-03': [1920, 968], 'n4-04': [1920, 946], 'n4-05': [1920, 952],
  'n4-06': [1920, 947], 'n4-07': [1920, 918], 'n4-08': [1920, 946], 'n4-09': [1920, 980], 'n4-10': [1920, 946],
  'n4-11': [1920, 951], 'n4-12': [1920, 950], 'n4-13': [1920, 971], 'n4-14': [1920, 950], 'n4-15': [1920, 974],
  'n4-16': [1920, 951],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'euro-replay', tag: 'Football', image: S('n4-01'), title: 'European club-football replay', text: 'A replay channel with a night match in progress and the group of replay channels listed on the left.' },
  { id: 'disney-shelf', tag: 'Family', image: S('n4-02'), title: 'A family and animation shelf', text: 'Poster tiles for a family series group, newest additions first, with year and score under each one.' },
  { id: 'tsn-hockey', tag: 'Hockey', image: S('n4-03'), title: 'Ice hockey with the timeline below', text: 'A live game in the player, a Canadian sports group beside it and the programme timeline along the bottom.' },
  { id: 'nba-final', tag: 'Basketball', image: S('n4-04'), title: 'One NBA channel per game', text: 'Basketball channels named by fixture, with the player on a full-time screen.' },
  { id: 'streaming-4k', tag: '4K series', image: S('n4-05'), title: 'Streaming-service series in 4K', text: 'A wall of posters from an Ultra HD series category, with the group list down the left side.' },
  { id: 'uk-general', tag: 'Networks', image: S('n4-06'), title: 'General UK channels', text: 'A group of general-entertainment channels with a news programme showing in the preview window.' },
  { id: 'hbo-drama', tag: 'Premium', image: S('n4-07'), title: 'Premium drama channels', text: 'A group of premium originals with a period drama playing next to the channel list.' },
  { id: 'baseball', tag: 'Baseball', image: S('n4-08'), title: 'Baseball, one channel per game', text: 'A baseball package where each fixture has its own entry, with a hitter at the plate on screen.' },
  { id: 'abc-local', tag: 'Local TV', image: S('n4-09'), title: 'Regional stations of a US network', text: 'Local affiliates listed by city, a morning show playing and the schedule bar running under the picture.' },
  { id: 'sky-studio', tag: 'Sports TV', image: S('n4-10'), title: 'Numbered sports channels', text: 'A premium sports package listed channel by channel, with a studio discussion on air.' },
  { id: 'anime-wall', tag: 'Anime', image: S('n4-11'), title: 'The anime section', text: 'A wall of anime posters mixing long-running favourites and recent seasons.' },
  { id: 'uk-news', tag: 'News', image: S('n4-12'), title: 'A news group in the UK list', text: 'A news category of round-the-clock channels, with the current bulletin next to the channel names.' },
  { id: 'cbs-regional', tag: 'Local TV', image: S('n4-13'), title: 'CBS stations from many cities', text: 'A network group with stations from different cities and a regional feature playing in the preview.' },
  { id: 'euro-replay-2', tag: 'Football', image: S('n4-14'), title: 'A second replay channel', text: 'Another club-football replay, this time with a close-up of a player and the scoreline in the corner.' },
  { id: 'us-news', tag: 'News', image: S('n4-15'), title: 'US news stations', text: 'A news category listing stations by city, with the programme on air shown on the right.' },
  { id: 'cfb', tag: 'American football', image: S('n4-16'), title: 'College football on a Saturday', text: 'A game under way on a sports network, with the other matchups of the day in the same group.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: '4K where the source has it', text: 'Many channels and titles stream in 4K and the rest in Full HD. What you see also depends on your screen and [your connection speed](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A guide that fills in', text: 'The [EPG](/support/troubleshooting/#blank-guide) loads in supported players, so tonight’s schedule is a scroll away.' },
  { icon: 'devices', title: 'No new hardware', text: 'Add a player app to a [screen you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or laptop.' },
  { icon: 'doc', title: 'Three ways to sign in', text: 'Xtream Codes, an M3U link or a MAG portal. The [login help](/support/getting-started/#login-details) shows which suits your app.' },
  { icon: 'grid', title: 'Groups that make sense', text: 'Sport, news, films, kids and world TV are arranged by type and country, so the [channel line-up](/channels/) stays browsable.' },
  { icon: 'screens', title: 'Screens you can count', text: 'Install the player on every device you like. Your [plan’s screen count](/pricing/) is how many may play together.' },
  { icon: 'chat', title: 'A person answers', text: 'Write to the [support team](/support/) at any hour and a real person looks at your setup, not a script.' },
  { icon: 'gift', title: 'Look before you pay', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and line.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Trial before payment', text: 'See Nexus4kTV on your own screen through a [free trial](/free-trial/) before you spend anything.' },
  { icon: 'plans', title: 'Prices without tricks', text: 'Each [plan card](/pricing/) shows the total, the length and the screens. No contract, no extras added later.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) covers you for 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Aimed at homes in the USA, Canada and Europe, with channels from every part of the world.' },
];
