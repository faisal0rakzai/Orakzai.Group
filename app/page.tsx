'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2, ChevronDown, Cpu, Layers3, Smartphone } from 'lucide-react';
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

const faqs = [
  { question: 'When was Orakzai Group established?', answer: `Orakzai Group was established in ${SITE.founded}.` },
  { question: 'What is Orakzai Group?', answer: 'A diversified business and technology group building businesses across technology, finance, real estate and emerging industries.' },
  { question: 'Are 12 Mother Companies and 250 Projects completed?', answer: 'No. These are long-term vision targets for the future, not completed achievements or current operating totals.' },
  { question: 'Where can I explore the Group’s ventures?', answer: 'Visit the ventures list above or the businesses directory for available company information and official venture links.' },
];

function VentureRow({ venture }: { venture: Venture }) {
  const content = <>
    <span className={`venture-mark mark-${venture.mark.toLowerCase()}`} aria-hidden="true">{venture.mark}</span>
    <span className="venture-copy"><strong>{venture.name}</strong><small>{venture.category}</small></span>
    {venture.planned ? <span className="venture-status">PLANNED</span> : <ArrowUpRight className="venture-open" size={16} aria-hidden="true" />}
  </>;

  return venture.href
    ? <a className="venture-row" href={venture.href} target={venture.href.startsWith('http') ? '_blank' : undefined} rel={venture.href.startsWith('http') ? 'noopener noreferrer' : undefined}>{content}</a>
    : <div className="venture-row venture-planned" aria-label={`${venture.name}, planned initiative`}>{content}</div>;
}

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<Category>('Popular');
  const visibleVentures = activeCategory === 'Popular' ? ventures : ventures.filter((venture) => venture.filter === activeCategory);

  return <div className="group-mobile-home">
    <section className="home-hero" aria-labelledby="home-title">
      <div className="established-block"><strong>{SITE.founded}</strong><span>GROUP ESTABLISHED</span></div>
      <h1 id="home-title">BUILDING<br /><em>THE FUTURE</em></h1>
      <p className="hero-description">A diversified business and technology group building businesses across multiple industries.</p>
      <div className="vision-pair" aria-label="Long-term vision targets">
        <div className="vision-stat"><strong>12</strong><span>Mother Companies</span><small>LONG-TERM VISION</small></div>
        <span className="vision-divider" aria-hidden="true" />
        <div className="vision-stat"><strong>250</strong><span>Projects</span><small>LONG-TERM VISION</small></div>
      </div>
      <Link className="home-cta" href="#featured-ventures">EXPLORE ORAKZAI GROUP <ArrowRight size={16} aria-hidden="true" /></Link>
    </section>

    <section className="featured-ventures" id="featured-ventures" aria-labelledby="ventures-heading">
      <h2 className="visually-hidden" id="ventures-heading">Featured ventures and initiatives</h2>
      <div className="venture-tabs" role="tablist" aria-label="Filter ventures">
        {categories.map((category) => <button key={category} role="tab" aria-selected={activeCategory === category} className={activeCategory === category ? 'is-active' : ''} onClick={() => setActiveCategory(category)}>{category}</button>)}
      </div>
      <div className="venture-list" role="tabpanel" aria-label={`${activeCategory} ventures`}>
        {visibleVentures.map((venture) => <VentureRow key={venture.name} venture={venture} />)}
      </div>
      <Link className="view-all" href="/companies">View All <ArrowRight size={14} aria-hidden="true" /></Link>
    </section>

    <section className="recognition-strip" aria-label="Verified corporate identity">
      <div className="identity-mark" aria-hidden="true">OG</div>
      <div className="identity-copy"><strong>Orakzai Group</strong><span>Established {SITE.founded} · Founder &amp; Chairman Faisal Orakzai</span></div>
      <ArrowUpRight size={16} aria-hidden="true" />
    </section>

    <section className="long-term" id="group-info" aria-labelledby="long-term-heading">
      <h2 id="long-term-heading">BUILT FOR<br /><em>THE LONG TERM</em></h2>
      <p className="long-term-copy">We are building an ecosystem for developing technology, businesses and opportunities. Our mission is to bring entrepreneurial thinking and practical capability together for the future.</p>
      <div className="long-term-stats" aria-label="Group facts and future goals">
        <div className="long-term-stat"><strong>2018</strong><span>GROUP FOUNDED</span></div>
        <div className="long-term-stat"><strong>12</strong><span>MOTHER COMPANIES · VISION</span></div>
        <div className="long-term-stat"><strong>250</strong><span>PROJECTS · VISION</span></div>
      </div>
      <p className="goal-disclaimer">12 Mother Companies and 250 Projects are future vision targets—not completed achievements.</p>
    </section>

    <section className="group-highlights" aria-labelledby="highlights-heading">
      <div className="compact-section-head"><span>ORAKZAI GROUP</span><h2 id="highlights-heading">A growing business ecosystem</h2></div>
      <div className="highlight-list">
        <div className="highlight-row"><span className="highlight-icon"><Cpu size={18} aria-hidden="true" /></span><span><strong>Technology</strong><small>OkzByte · AI &amp; Technology</small></span><ArrowUpRight size={15} aria-hidden="true" /></div>
        <div className="highlight-row"><span className="highlight-icon"><Layers3 size={18} aria-hidden="true" /></span><span><strong>Finance &amp; digital ventures</strong><small>OKBOND · Blockchain &amp; Digital Finance</small></span><ArrowUpRight size={15} aria-hidden="true" /></div>
        <div className="highlight-row"><span className="highlight-icon"><Building2 size={18} aria-hidden="true" /></span><span><strong>Other initiatives</strong><small>Shamim Forever · Orakzai Properties (planned)</small></span><ChevronDown size={15} aria-hidden="true" /></div>
      </div>
    </section>

    <section className="digital-promo" aria-labelledby="digital-heading">
      <span className="digital-icon"><Smartphone size={21} aria-hidden="true" /></span>
      <div className="digital-copy"><span>DIGITAL ECOSYSTEM</span><h2 id="digital-heading">Explore the Group’s ventures</h2><p>Discover available businesses and initiatives across the Orakzai ecosystem.</p></div>
      <Link href="/companies" aria-label="Explore Orakzai Group businesses"><ArrowRight size={18} aria-hidden="true" /></Link>
    </section>

    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="compact-section-head"><span>QUICK ANSWERS</span><h2 id="faq-heading">Frequently Asked Questions</h2></div>
      <div className="faq-list">{faqs.map((faq) => <details className="faq-item" key={faq.question}><summary>{faq.question}<ChevronDown size={16} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div>
    </section>

    <section className="latest-news" aria-labelledby="news-heading">
      <div><span className="news-eyebrow">THE NEWSROOM</span><h2 id="news-heading">Latest News</h2><p>Official announcements and Group updates will be shared through the Newsroom.</p></div>
      <Link href="/news">Visit Newsroom <ArrowRight size={14} aria-hidden="true" /></Link>
    </section>
  </div>;
}
