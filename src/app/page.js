import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Nexus4kTV | #1 IPTV Subscription Provider in 4K';
const description =
  'Nexus4kTV (also typed Nexus 4K TV): the best IPTV subscription and #1 IPTV service for the USA, Canada and Europe, with 50,000+ channels and 200,000+ VOD in 4K.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: text on the left, framed player screenshot on the right */}
      <section className="mi-hero" aria-labelledby="hero-title">
        <div className="container mi-hero__inner">
          <div className="mi-hero__copy hero-enter">
            <p className="mi-hero__pill">
              <b>4K</b> {lowestMonthly ? `From ${lowestMonthly} a month` : 'IPTV for every screen'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">Nexus4kTV</span> puts 50,000+ live channels and 200,000+ VOD titles on every screen at home
            </h1>
            <p className="lead">
              Nexus4kTV (you will also see it typed Nexus 4K TV) is the IPTV subscription for the USA, Canada and Europe that turns a plain internet line into <Link href="/channels/">50,000+ live channels</Link>, 200,000+ movies and series on demand and 4K picture wherever the source has it. It plays on the <Link href="/devices/">TV, stick, phone or laptop you already own</Link>, and each device has its own <Link href="/installation/">setup guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Compare the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free first
                </WhatsAppButton>
              )}
            </div>
            <ul className="mi-hero__points">
              <li><Icon name="spark" /> 4K and Full HD</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> Help on WhatsApp, 24/7</li>
            </ul>
          </div>

          <div className="mi-hero__stage">
            <div className="hero__screen">
              <Image
                src="/images/hero/n4-hero-f1.webp"
                alt="Nexus4kTV player showing the Formula 1 and Moto GP channel group with a live paddock interview"
                width={1920}
                height={950}
                sizes="(max-width: 960px) 100vw, 620px"
                priority
                unoptimized
              />
            </div>
            <span className="mi-hero__float mi-hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </span>
            <span className="mi-hero__float mi-hero__float--b" aria-hidden="true">
              <Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </span>
          </div>
        </div>
      </section>

      {/* Facts strip */}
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

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Nexus4kTV plans: 3, 6 or 12 months, 1 to 3 screens" id="plans-title">
            Every plan opens the full [channel line-up](/channels/), the VOD library, 4K and Full HD streams, the TV guide and [round-the-clock help](/support/). The longer you commit, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Three steps between you and the first channel" id="how-title">
            No installer visit, no dish, no box to rent. A [supported device](/devices/) and a home internet line are enough.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="Real Nexus4kTV screens, scroll through them" id="gallery-title">
            Untouched captures from a player app: live sport beside its guide, news, networks, premium drama and 4K series shelves. All of it comes with one [Nexus4kTV plan](/pricing/), and the [channels page](/channels/) explains the grouping.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Like what you see on these screens?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, confirm your <Link href="/devices/">device</Link> works, or ask whether your own favourite channel is included.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Open the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What is on" title="Sport, films, news and kids, each in its own corner" id="cats-title">
            Every kind of programme has a dedicated section, so tonight’s match or the next episode is only a few clicks from the home screen.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Plays on what is already in your home" id="devices-title">
            Nexus4kTV works on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, each with a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every supported device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Resellers</span>
              <h2 id="resell-title">Start your own IPTV business with Nexus4kTV</h2>
              <p className="lead">
                Buy credits in bulk, open client lines from your own panel and charge what you like. One credit pays for one month of one connection, and packs begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller programme <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A personal panel</strong> for opening, renewing and tracking lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> of {packs[0].credits} up to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>WhatsApp backup</strong> straight from the Nexus4kTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="What people ask before subscribing" id="faq-title">
              Brief answers to the most common questions. The [full FAQ](/faq/) and the [help centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section section--alt" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="Blog" title="Two in-depth reads for new subscribers" id="blog-title">
            Thorough, practical articles from the team. Both live on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Be ready before the next kick-off"
        text="Choose a plan today, or [request a free trial](/free-trial/) and check the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'Open the Nexus4kTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Try it free first"
      />
    </>
  );
}
