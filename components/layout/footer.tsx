import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '@/lib/site';

export default function Footer() {
  return <footer className="site-footer"><div className="footer-top"><div><p className="eyebrow">ORAKZAI GROUP</p><h2>Building with a<br/><em>long-term view.</em></h2><Link href="/contact/partnerships" className="text-link">Start a conversation <ArrowUpRight size={15}/></Link></div><div className="footer-columns"><div><span className="footer-label">Explore</span><Link href="/about">About</Link><Link href="/companies">Businesses</Link><Link href="/innovation">Innovation</Link><Link href="/news">Newsroom</Link></div><div><span className="footer-label">Our ventures</span>{SITE.ventures.map((v) => <a key={v.name} href={v.href} target="_blank" rel="noreferrer">{v.name}<ArrowUpRight size={12}/></a>)}</div><div><span className="footer-label">Connect</span><Link href="/contact">Contact</Link><Link href="/contact/partnerships">Partnerships</Link><Link href="/careers">Careers</Link><Link href="/investor-relations">Investor relations</Link></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Orakzai Group. All rights reserved.</span><span>Built with purpose. Guided by the long view.</span><Link href="/about/governance">Governance &amp; responsibility</Link></div></footer>;
}
