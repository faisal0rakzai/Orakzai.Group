import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export default function ComingSoonPage({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="subpage"><div className="subpage-orbit" aria-hidden="true"/><div className="subpage-inner"><Link href="/" className="back-link"><ArrowLeft size={14}/> Back to Orakzai Group</Link><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="subpage-copy">{description}</p><div className="subpage-note"><span className="status-dot"/>More information is being prepared for this section.</div><Link href="/contact" className="text-link">Get in touch <ArrowUpRight size={15}/></Link></div></section>;
}
