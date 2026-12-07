/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Nexus4kTV | Getting Started: Plan to First Channel',
    metaDescription: 'Nexus4kTV getting started: pick a plan, receive your Xtream, M3U or MAG login, add a player and open 50,000+ channels in 4K. 24/7 WhatsApp support.',
    intro: 'Your first day with the service, from choosing a plan to the first channel on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'What happens when you order',
        body: [
          'Choose your screens and plan length on the [pricing page](/pricing/), or use the [order form](/order/). Either way WhatsApp opens with your choice typed out, and you only press send.',
          'A person on the team answers, agrees the price and payment method with you, and switches your line on. Nothing is paid on this website.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The three login types',
        body: [
          'Your details arrive in one of three forms: **Xtream Codes** (a server address, a username and a password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes fits most current players, because groups, the guide and the VOD shelves all load from it. An M3U link works in nearly every player, VLC included. A MAG portal is for MAG boxes only and is bound to the MAC address on the box.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Nexus4kTV plays inside player apps made by other companies, and which one runs best depends on your screen. The team names a good one for your exact model when you order.',
          'Install it, then open the [guide for your device](/installation/). The same player can go on several devices; your plan only limits how many play at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the details exactly as they were sent. Logins are case-sensitive, and a space left after the password is enough to cause an error. The first sync downloads the channel list and the guide, so give it a minute or two.',
          'When it finishes, star the channels you open every day so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Using the free trial',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and a few channels you care about. WhatsApp opens with those answers ready to send.',
          'Test access comes back in the same chat, and it costs nothing. Only choose a plan if the picture convinces you. The [plan guide](/blog/pick-the-right-iptv-plan/) lists what to try during the trial.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Nexus4kTV | IPTV Fixes: Buffering, Login & EPG',
    metaDescription: 'Nexus4kTV troubleshooting: quick fixes for buffering, a refused login, an empty TV guide, a dead channel or a crashing app, with 24/7 WhatsApp backup.',
    intro: 'The fixes we give most often. If one does not work, the team is on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'Picture freezes or buffers',
        body: [
          'Restart the screen and the router, and swap Wi-Fi for a network cable if you can. Pause game downloads, cloud backups and any other streams in the house.',
          'Also count your screens: a phone or spare TV left playing uses one of them. The [buffering guide](/blog/stop-iptv-buffering/) goes through each check step by step.',
        ],
      },
      {
        slug: 'login-error',
        title: 'Login refused by the player',
        body: [
          'Type the details in again by hand instead of pasting. Look for capital letters, a zero where a letter O belongs, and a server address missing its “http://” or port number.',
          'Still refused? Photograph the error and send it from the [contact page](/contact/). The team checks your line and resends the details if needed.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) shows nothing',
        body: [
          'Guide data frequently lands a few minutes after the first sign-in. Open the player settings and run “Refresh EPG” or “Update guide” once.',
          'A few players only fill the guide when you sign in with Xtream Codes. If you are on an M3U link, ask the team whether a different login type would suit your app better.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Open two or three other channels first. If they play, the fault is limited to that channel, so send us its exact name and group.',
          'If nothing plays, restart the player and router, then run the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player closes by itself',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Fire TV Stick a nearly full drive is the most common cause.',
          'If it keeps closing, reinstall the player or ask the team for another app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Nexus4kTV | Renewals, Screens & 5-Day Refund Help',
    metaDescription: 'Nexus4kTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed automatically.',
    intro: 'Renewing, adding screens, asking for a refund and keeping your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'A plan never renews on its own, because this website stores no card details. Message the team before your plan ends, then pick the next length in that chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'If you need one more screen, send your current plan details from the [contact page](/contact/). The team explains how it is added to your existing line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'When a technical fault keeps you from watching and support cannot fix it within 5 days of purchase, you may request a refund. Full conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login to yourself',
        body: [
          'A login is meant for your own household. Never post it online or hand it to people outside your home: shared lines can be stopped, and every extra viewer uses up one of your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
