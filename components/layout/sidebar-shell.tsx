'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';

const menus = [
  { name: 'About', href: '/about', items: [['Our Group', '/about'], ['Mission & Vision', '/about/mission'], ['Governance', '/about/governance'], ['Leadership', '/leadership']] },
  { name: 'Businesses', href: '/companies', items: [['Our Businesses', '/our-businesses'], ['OkzByte', '/companies/okzbyte'], ['OKBOND', '/companies/orakzai-bond'], ['Shamim Forever', '/companies/shamim-forever'], ['Orakzai Foundation', '/companies/orakzai-foundation']] },
  { name: 'Divisions', href: '/financial-markets', items: [['Financial Markets', '/financial-markets'], ['Investment', '/investment'], ['Innovation', '/innovation'], ['Open Source', '/open-source']] },
  { name: 'Innovation', href: '/innovation', items: [['Technology', '/innovation/technology'], ['Research', '/innovation/research'], ['Collaborations', '/innovation/collaborations']] },
  { name: 'Research', href: '/innovation/research', items: [['Research & Insights', '/innovation/research'], ['Market Insights', '/financial-markets/insights'], ['Education', '/financial-markets/education']] },
  { name: 'Global Presence', href: '/global-presence', items: [['Global Presence', '/global-presence'], ['Contact & Offices', '/contact/offices']] },
  { name: 'Newsroom', href: '/news', items: [['News & Updates', '/news'], ['Press', '/news/press'], ['Media', '/news/media']] },
];

function Wordmark() {
  return <Link href="/" className="brand" aria-label="Orakzai Group home"><span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 42 42" fill="none"><path d="M4 31 18 8l8 12 5-7 8 18H4Z" stroke="currentColor" strokeWidth="1.8"/><path d="m12 31 7-11 6 8 4-6 5 9" stroke="currentColor" strokeWidth="1.4"/><circle cx="31" cy="10" r="2" fill="currentColor"/></svg></span><span className="brand-type"><b>ORAKZAI</b><small>GROUP</small></span></Link>;
}

export default function SidebarShell() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  return <header className="site-header" onMouseLeave={() => setActive(null)}>
    <div className="header-inner"><Wordmark />
      <nav className={`desktop-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
        {menus.map((item) => <div key={item.name} className="nav-item" onMouseEnter={() => setActive(item.name)}>
          <Link href={item.href} className="nav-link" onFocus={() => setActive(item.name)}>{item.name}<ChevronDown size={12} aria-hidden="true" /></Link>
          {active === item.name && <div className="mega-menu"><div className="mega-intro"><span className="eyebrow">Explore Orakzai Group</span><strong>{item.name}<br />at a glance.</strong><span className="mega-rule" /><Link href={item.href} onClick={() => {setOpen(false); setActive(null)}}>Explore {item.name}<ArrowUpRight size={15}/></Link></div><div className="mega-links">{item.items.map(([label, href]) => <Link key={href} href={href} onClick={() => {setOpen(false); setActive(null)}}>{label}<ArrowUpRight size={14}/></Link>)}</div></div>}
        </div>)}
        <Link href="/global-presence" className="nav-contact">Contact <ArrowUpRight size={13}/></Link>
      </nav>
      <Link href="/contact/partnerships" className="header-cta">Partner with us <ArrowUpRight size={14}/></Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>;
}
