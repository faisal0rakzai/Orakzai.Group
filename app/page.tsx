'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2, Cpu, Landmark, Layers3, Sparkles } from 'lucide-react';
import { SITE } from '@/lib/site';

const categories = ['Popular', 'Technology', 'Finance', 'Real Estate'] as const;
type Category = (typeof categories)[number];

type Venture = {
  name: string;
  category: string;
  filter: Category;
  mark: string;
  href?: string;
  planned?: boolean;
};

const ventures: Venture[] = [
  { name: 'OkzByte', category: 'AI & Technology', filter: 'Technology', mark: 'O', href: SITE.ventures[0].href },
  { name: 'OKBOND', category: 'Blockchain & Digital Finance', filter: 'Finance', mark: 'B', href: SITE.ventures[1].href },
  { name: 'Shamim Forever', category: 'Luxury & Lifestyle', filter: 'Popular', mark: 'S', href: SITE.ventures[2].href },
  { name: 'Orakzai Properties', category: 'Real Estate · planned initiative', filter: 'Real Estate', mark: 'P', planned: true },
  { name: 'Orakzai Group', category: 'Business Ecosystem', filter: 'Popular', mark: 'OG', href: '/companies' },
];

function VentureRow({ venture }: { venture: Venture }) {
  const content = <>
    <span className={`mobile-venture-mark mark-${venture.mark.toLowerCase()}`} aria-hidden="true">{venture.mark}</span>
    <span className="mobile-venture-copy"><strong>{venture.name}</strong><small>{venture.category}</small></span>
    {venture.planned ? <span className="venture-status">PLANNED</span> : <ArrowUpRight className="venture-open" size={17} aria-hidden="true" />}
  </>;
  return venture.href
    ? <a className="mobile-venture-row" href={venture.href} target={venture.href.startsWith('http') ? '_blank' : undefined} rel={venture.href.startsWith('http') ? 'noopener noreferrer' : undefined}>{content}</a>
    : <div className="mobile-venture-row mobile-venture-planned" aria-label={`${venture.name}, planned initiative`}>{content}</div>;
}

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<Category>('Popular');
  const visibleVentures = activeCategory === 'Popular'
    ? ventures
    : ventures.filter((venture) => venture.filter === activeCategory);

  return <main className="group-mobile-home">
    <section className="mobile-home-hero" aria-labelledby="home-title">
      <div className="established-block"><strong>{SITE.founded}</strong><span>GROUP ESTABLISHED</span></div>
      <p className="mobile-hero-kicker">ORAKZAI GROUP</p>
      <h1 id="home-title">BUILDING<br /><em>THE FUTURE</em></h1>
      <p className="mobile-hero-description">A diversified business and technology group building businesses across technology, finance, real estate and emerging industries.</p>
      <div className="mobile-vision-pair" aria-label="Future vision targets">
        <div className="mobile-vision-stat"><strong>12</strong><span>Mother Companies</span><small>LONG-TERM VISION</small></div>
        <div className="mobile-vision-divider" aria-hidden="true" />
        <div className="mobile-vision-stat"><strong>250</strong><span>Projects</span><small>LONG-TERM VISION</small></div>
      </div>
      <Link className="mobile-home-cta" href="#group-info">EXPLORE OUR GROUP <ArrowRight size={16} aria-hidden="true" /></Link>
      <span className="mobile-hero-footnote">A VISION FOR WHAT WE CAN BUILD TOGETHER</span>
    </section>

    <section className="mobile-ventures" aria-labelledby="ventures-heading">
      <div className="mobile-section-heading"><span>OUR ECOSYSTEM</span><h2 id="ventures-heading">Ventures &amp; initiatives</h2></div>
      <div className="mobile-venture-tabs" role="tablist" aria-label="Filter ventures">
        {categories.map((category) => <button key={category} role="tab" aria-selected={activeCategory === category} className={activeCategory === category ? 'is-active' : ''} onClick={() => setActiveCategory(category)}>{category}</button>)}
      </div>
      <div className="mobile-venture-list" role="tabpanel" aria-label={`${activeCategory} ventures`}>
        {visibleVentures.map((venture) => <VentureRow key={venture.name} venture={venture} />)}
      </div>
      <Link className="mobile-view-all" href="/companies">View all businesses <ArrowRight size={14} aria-hidden="true" /></Link>
    </section>

    <section className="mobile-recognition" aria-labelledby="identity-heading">
      <div className="identity-seal" aria-hidden="true"><span>OG</span><i /></div>
      <div><span className="mobile-section-label">CORPORATE IDENTITY</span><h2 id="identity-heading">An independent group.<br /><em>A long-term vision.</em></h2><p>Established in 2018, Orakzai Group brings together businesses and initiatives under a shared ambition. This section reflects verified group identity—not awards, rankings, or claimed partnerships.</p></div>
    </section>

    <section className="mobile-long-term" id="group-info" aria-labelledby="long-term-heading">
      <span className="mobile-section-label"><Sparkles size={13} aria-hidden="true" /> OUR PURPOSE</span>
      <h2 id="long-term-heading">BUILT FOR<br /><em>THE LONG TERM</em></h2>
      <p className="mobile-long-term-copy">We are building an ecosystem for developing technology, businesses and opportunities. Our mission is to bring entrepreneurial thinking and practical capability together—creating a stronger foundation for what comes next.</p>
      <div className="mobile-fact-list">
        <div className="mobile-fact"><span className="fact-icon"><Landmark size={17} /></span><span><small>FOUNDED</small><strong>2018</strong></span></div>
        <div className="mobile-fact"><span className="fact-icon"><Building2 size={17} /></span><span><small>FOUNDER &amp; CHAIRMAN</small><strong>Faisal Orakzai</strong></span></div>
        <div className="mobile-fact"><span className="fact-icon"><Layers3 size={17} /></span><span><small>GROUP VISION · FUTURE GOAL</small><strong>12 Mother Companies</strong></span></div>
        <div className="mobile-fact"><span className="fact-icon"><Cpu size={17} /></span><span><small>LONG-TERM PROJECT VISION · FUTURE GOAL</small><strong>250 Projects</strong></span></div>
      </div>
      <p className="mobile-goal-note">The 12-company and 250-project figures are future vision targets—not completed achievements or current operating totals.</p>
    </section>
  </main>;
}
