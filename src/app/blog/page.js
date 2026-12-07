import BlogList from '@/components/BlogList';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { posts } from '@/data/blog';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Nexus4kTV | IPTV Blog: Plan Picking & Buffering Fixes';
const description =
  'Nexus4kTV blog: two in-depth guides on choosing the best IPTV subscription for your screens and budget, and on ending buffering with Wi-Fi and device fixes.';
const path = '/blog/';

export const metadata = buildMetadata({ title, description, path });

export default function BlogIndex() {
  const crumbs = [{ name: 'Blog', path }];
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const slim = sorted.map(({ slug, title: t, description: d, category, date, readMinutes, image }) => ({ slug, title: t, description: d, category, date, readMinutes, image }));
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageLd({ path, name: title, description, type: 'CollectionPage' }), hasPart: sorted.map((p) => ({ '@id': `${absoluteUrl(`/blog/${p.slug}/`)}#article` })) },
          breadcrumbLd(crumbs),
        )}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Blog"
        title="Two in-depth Nexus4kTV guides"
        lead="Two thorough, hands-on articles from the Nexus4kTV team: choosing the right plan, and getting rid of buffering for good. Short answers live in the [help centre](/support/)."
      />
      <section className="section">
        <div className="container">
          <BlogList posts={slim} />
        </div>
      </section>
      <CtaBand title="Missing a topic?" text="Send your idea to the team from the [contact page](/contact/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
