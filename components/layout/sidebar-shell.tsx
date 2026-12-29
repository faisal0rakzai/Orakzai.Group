'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import styles from './sidebar-shell.module.css';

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
  return <Link href="/" className={styles.brand} aria-label="Orakzai Group home"><span className={styles.brandMark} aria-hidden="true"><svg viewBox="0 0 42 42" fill="none"><path d="M4 31 18 8l8 12 5-7 8 18H4Z" stroke="currentColor" strokeWidth="1.8"/><path d="m12 31 7-11 6 8 4-6 5 9" stroke="currentColor" strokeWidth="1.4"/><circle cx="31" cy="10" r="2" fill="currentColor"/></svg></span><span className={styles.brandType}><b>ORAKZAI</b><small>GROUP</small></span></Link>;
}

export default function SidebarShell() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const isHome = usePathname() === '/';
  return <header className={`${styles.siteHeader} ${isHome ? styles.homeHeader : ''}`} onMouseLeave={() => setActive(null)}>
    <div className={styles.headerInner}><Wordmark />
      <nav className={`${styles.desktopNav} ${open ? styles.navOpen : ''}`} aria-label="Main navigation">
        {menus.map((item) => <div key={item.name} className={styles.navItem} onMouseEnter={() => setActive(item.name)}>
          <Link href={item.href} className={styles.navLink} onFocus={() => setActive(item.name)}>{item.name}<ChevronDown size={12} aria-hidden="true" /></Link>
          {active === item.name && <div className={styles.megaMenu}><div className={styles.megaIntro}><span className="eyebrow">Explore Orakzai Group</span><strong>{item.name}<br />at a glance.</strong><span className={styles.megaRule} /><Link href={item.href} onClick={() => {setOpen(false); setActive(null)}}>Explore {item.name}<ArrowUpRight size={15}/></Link></div><div className={styles.megaLinks}>{item.items.map(([label, href]) => <Link key={href} href={href} onClick={() => {setOpen(false); setActive(null)}}>{label}<ArrowUpRight size={14}/></Link>)}</div></div>}
        </div>)}
        <Link href="/global-presence" className={styles.navContact}>Contact <ArrowUpRight size={13}/></Link>
      </nav>
      <Link href="/contact/partnerships" className={styles.headerCta}>Partner with us <ArrowUpRight size={14}/></Link>
      <button className={styles.menuToggle} onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>;
}
