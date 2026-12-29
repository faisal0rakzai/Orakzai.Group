import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function PortalNav() {
  return <nav aria-label="Client portal navigation" className="portal-links"><Link href="/contact/general">General enquiries <ArrowUpRight size={14}/></Link><Link href="/contact/business">Business enquiries <ArrowUpRight size={14}/></Link><Link href="/contact/partnerships">Partnership applications <ArrowUpRight size={14}/></Link></nav>;
}
