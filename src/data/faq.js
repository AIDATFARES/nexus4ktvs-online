export const faqCategories = [
  {
    id: 'basics',
    title: 'About Nexus4kTV',
    items: [
      { q: 'What exactly is Nexus4kTV?', a: 'Nexus4kTV is a subscription for live TV and on-demand films and series that arrives over your home internet, with no dish or cable box. You put a player app on a TV, stick, phone or laptop, type in one login and the channels appear. Every common screen has its own [setup guide](/installation/).' },
      { q: 'Is it Nexus4kTV, Nexus 4K TV or Nexus4ktvs?', a: 'They all lead to the same service. The name is written Nexus4kTV, and people also type Nexus 4K TV, Nexus4kTV IPTV, Nexus 4K TV IPTV or Nexus4ktvs (the web address is nexus4ktvs.online). Searching for any of them finds this website.' },
      { q: 'What is included in a subscription?', a: 'Every plan has 50,000+ live channels and 200,000+ VOD movies and series, sorted by country and category, in 4K and Full HD with a TV guide. The [channels page](/channels/) shows how the line-up is organised.' },
      { q: 'Do I still need a dish, aerial or cable box?', a: 'No. The service travels only over your internet line. You need a [supported screen](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture at home before you pay.' },
      { q: 'Where is it meant to be used?', a: 'It is built for homes in the USA, Canada and Europe, and the line-up carries channels from all over the world. Living somewhere else? [Ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'Three lengths: 3, 6 and 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows every total together with its price per month.' },
      { q: 'What counts as a screen?', a: 'A screen is one device playing at a given moment. You may install the app on as many devices as you want; the plan sets how many can watch together.' },
      { q: 'Is a 2-screen plan cheaper than buying two 1-screen plans?', a: 'Yes. It costs 10% less than two single-screen plans of the same length, which suits a shared household.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually yes. [Message the team](/contact/) with your plan details and they explain how to add a screen or renew.' },
      { q: 'Will my card be charged again without warning?', a: 'No. This website keeps no card details, so nothing renews by itself. You choose when to renew, on WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can play it?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app do I install?', a: 'That depends on your screen. When you order, the team names a player that suits your exact model, and the [login help](/support/getting-started/#login-details) explains what each app type needs.' },
      { q: 'Can I watch away from home?', a: 'Yes. The login works on any internet line, as long as you stay inside the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How do I receive my login?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is the setup hard?', a: 'It is not. Install a player, type your details and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can walk you through it live.' },
      { q: 'Does it come with a TV guide?', a: 'Yes. The EPG is included and shows in players that support it. If it looks empty, the [blank guide fix](/support/troubleshooting/#blank-guide) helps.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and switches your line on in the WhatsApp chat. Nothing is charged on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you may ask for a refund. The terms are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast must my internet be?', a: 'Plan on about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A cable beats Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) runs through each check.' },
      { q: 'One channel will not start. What should I do?', a: 'Open two other channels to rule out your line, restart the app, then [send us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any hour. Real people answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. The free trial needs no card, and the team sends your test access on WhatsApp.' },
  { q: 'What is worth testing?', a: 'The live channels you really watch, the TV guide, and the picture on your own device and internet line. List your must-have channels in the form, and see the [plan guide](/blog/pick-the-right-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you like what you saw, pick a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I trial on a MAG box?', a: 'Yes. Choose “MAG portal” in the form, then send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What is one credit worth?', a: 'One credit is one month of service for one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who decides my clients’ prices?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick estimate of your margin.' },
  { q: 'How do I get into the panel?', a: 'Choose a credit pack and send the request on WhatsApp. When the payment is confirmed, the team opens your panel.' },
  { q: 'May I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my clients?', a: 'You are their first contact. The Nexus4kTV team backs you up 24/7 on WhatsApp, and your clients can read the free public [setup guides](/installation/).' },
];
