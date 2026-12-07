import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Nexus4kTV”, “we”, “us”)` : 'Nexus4kTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Nexus4kTV | Terms of Service for Every Plan',
    metaDescription: 'Nexus4kTV terms of service: how orders and activation work, screen limits, household use, refunds and support, written plainly before you subscribe.',
    description: 'The rules for using this website and for buying a Nexus4kTV plan.',
    sections: [
      { h: '1. Scope', p: [`These terms cover everyone who visits ${domain} and every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What you are buying', p: ['Nexus4kTV gives access to an internet television service. Once your order is confirmed we send login details, which you type into a compatible player app made by someone else. We neither build nor control those apps.', 'Channels and VOD titles change over time. If a particular channel matters to you, ask the [team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and [order form](/order/), which merely prepare that message. This website does not take payments.', facts.paymentMethods.length ? `We accept: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment methods available to you in the chat when you order.'] },
      { h: '4. Screens and your household', p: ['A plan allows a fixed number of screens to play at the same moment. You may install the player on more devices, but only that many can stream together.', 'A login belongs to your household. Sharing it with people outside your home, reselling it or posting it publicly is not permitted, and lines used that way can be suspended. Reselling is possible only through the official [reseller programme](/reseller/).'] },
      { h: '5. Acceptable use', p: ['Do not use the service for anything unlawful, do not disrupt it, do not record or redistribute streams, and do not bypass its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service stable, yet your experience also depends on your internet line, your device and third-party apps that we do not control. Uninterrupted access cannot be promised.'] },
      { h: '8. Copyright', p: ['We respect content owners. How to raise a concern is explained in our [DMCA & Copyright Policy](/dmca/).'] },
      { h: '9. Liability', p: ['As far as the law allows, Nexus4kTV is not responsible for indirect or consequential loss arising from use of the service. Your statutory consumer rights stay untouched.'] },
      { h: '10. Changes to these terms', p: ['We may revise these terms from time to time. The date at the top of this page marks the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms follow the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Write to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Nexus4kTV | Privacy Policy: What We Keep and Why',
    metaDescription: 'Nexus4kTV privacy policy: no accounts, no tracking cookies, forms that only open WhatsApp, the little subscription data we hold and how to exercise your rights.',
    description: 'What this website and the Nexus4kTV team collect, why we collect it, and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website gathers', p: ['There are no customer accounts, and the site does not store what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as IP address, browser type and the pages requested, in order to deliver the site securely.'] },
      { h: '3. Cookies and browser storage', p: ['We set no advertising or analytics cookies. The site saves one session flag in your browser so that the WhatsApp tip stays closed once you dismiss it. If that changes we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, your profile name and what you write, and we use that to answer, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and meet legal duties, and are deleted afterwards.'] },
      { h: '7. Sharing', p: ['Personal data is never sold. It is shared only with providers needed to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To view, correct or delete your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['We may change this policy. The “last updated” date shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Nexus4kTV | Refund Policy: 5 Days to Report a Fault',
    metaDescription: 'Nexus4kTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, request your money back. Steps and conditions.',
    description: 'When a Nexus4kTV plan qualifies for a refund and how to ask for one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels first. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault keeps you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be solved in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When no refund is due', p: ['Refunds cover faults on our side that support cannot solve. They normally do not apply when the cause is a connection slower than the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give us a chance first', p: ['Most issues, such as a [login error](/support/troubleshooting/#login-error), picking a player or [buffering](/blog/stop-iptv-buffering/), are fixed quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money comes back', p: ['Approved refunds return by the original payment method where possible. Timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy changes the rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Nexus4kTV | DMCA & Copyright Notices Explained',
    metaDescription: 'Nexus4kTV DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and what happens to repeat infringers.',
    description: 'How rights holders can raise a copyright concern with Nexus4kTV, and how counter-notices are dealt with.',
    sections: [
      { h: '1. Where we stand', p: ['Nexus4kTV respects content owners and expects customers to do likewise. We read every copyright notice and act on valid ones, which may mean removing or disabling access to the material.'] },
      { h: '2. How to send a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to find it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and appear only to describe [compatibility](/devices/). Naming them does not imply endorsement.'] },
    ],
  },
};
