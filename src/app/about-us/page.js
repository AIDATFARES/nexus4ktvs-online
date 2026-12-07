import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Nexus4kTV | About the Team Behind the 4K IPTV Service';
const description =
  'Nexus4kTV (also typed Nexus 4K TV or Nexus4ktvs): the best IPTV subscription for the USA, Canada and Europe, with 50,000+ channels, 200,000+ VOD and 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, setup guides and [policies](/terms-of-service/) are all public, so you decide with every fact in view.' },
  { icon: 'devices', title: 'Hardware you own', text: 'The service plays on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [setup guide](/installation/) covers one device, so you read only the steps that apply to you.' },
  { icon: 'chat', title: 'People who answer', text: 'Your message reaches a team member who looks at your actual setup. Start from the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="Who is behind Nexus4kTV"
        lead="Nexus4kTV (also written Nexus 4K TV, Nexus4kTV IPTV or Nexus4ktvs) is a [4K IPTV service](/features/) for people who want live TV, sport and films without a cable contract, a satellite dish or a technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/nx-world-reel.webp" alt="Illustration of a globe connecting the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What the service does</h2>
            <p>
              Live channels and a VOD library reach your home over the internet, in up to 4K. You add a player app to a <Link href="/devices/">device you already own</Link>, enter the login we send, and the line-up appears sorted by type and country.
            </p>
            <h2>Why the name is written this way</h2>
            <p>
              The name joins “Nexus” (a meeting point), “4K” (the picture quality) and “TV”. People type it as Nexus4kTV, Nexus 4K TV or Nexus4ktvs, and any of them finds us. We keep <Link href="/pricing/">plans easy to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit, and explain each step in plain words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Nexus4kTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four promises to customers" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Built around three home regions</h2>
          <p>
            Our viewers live in the USA, Canada and Europe, so national and local channels from those regions sit beside packages from the rest of the world. After something specific? Check the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>For people who want to resell</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller programme</Link>, with a personal panel and credit packs that cost less per credit as they grow.
          </p>
          <h2>Content owners come first</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and valid notices from rights holders are acted on.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Say hello to the Nexus4kTV team" text="Write to us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
