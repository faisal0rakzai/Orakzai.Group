import { PortalNav } from '../portal-nav';

export const metadata = { title: 'Applications — Client Portal' };

export default function ApplicationsPage() {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest2 text-gold-400">Client Portal</p>
      <h1 className="mt-4 font-serif text-4xl font-light text-white">Applications</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/55">
        Track applications and onboarding steps here.
      </p>
      <div className="mt-10">
        <PortalNav />
      </div>
    </div>
  );
}
