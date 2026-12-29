import Link from 'next/link';
import { ArrowDown, ArrowUpRight, ChevronRight } from 'lucide-react';
import Reveal from '@/components/reveal';
import CinematicScene from '@/components/home/cinematic-scene';
import { HOME_SCENES } from '@/lib/home-scenes';
import { SITE } from '@/lib/site';

function SceneIndicator({ scenes }: { scenes: { id: string; eyebrow?: string; title: string }[] }) {
  const sections = scenes.filter((s) => s.id !== 'hero');
  return (
    <div className="pointer-events-none absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex">
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className="pointer-events-auto group flex items-center gap-3"
          aria-label={`Go to ${s.eyebrow || s.title}`}
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/0 transition-all duration-300 group-hover:text-gold-300">
            {s.eyebrow || s.title}
          </span>
          <span className="h-px w-6 bg-white/30 transition-all duration-300 group-hover:w-10 group-hover:bg-gold-400" />
        </a>
      ))}
    </div>
  );
}

export default function HomePage() {
  const [hero, ...rest] = HOME_SCENES;
  const entityScenes = rest.filter((s) =>
    ['orakzai-bond', 'orakzai-foundation', 'shamim-forever', 'okzbyte', 'orakzaix'].includes(s.id)
  );

  return (
    <>
      <CinematicScene
        id={hero.id}
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        videoSrc={hero.video}
        poster={hero.poster}
        align={hero.align}
        tint={hero.tint}
      >
        <div className="mt-10 flex animate-fade-up flex-col gap-4 sm:flex-row" style={{ animationDelay: '580ms' }}>
          <Link
            href="/about"
            className="group inline-flex items-center justify-center gap-2 bg-gold-500 px-8 py-4 text-sm font-medium uppercase tracking-[0.14em] text-black transition-colors hover:bg-gold-400"
          >
            Discover the Group
          </Link>
          <a
            href="#our-company"
            className="inline-flex items-center justify-center gap-2 border border-white/25 px-8 py-4 text-sm font-medium uppercase tracking-[0.14em] text-white transition-all hover:border-gold-400 hover:text-gold-300"
          >
            Our Story
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block" aria-hidden>
          <div className="h-14 w-px overflow-hidden bg-white/15">
            <div className="h-1/2 w-px animate-[fade-up_1.6s_ease-in-out_infinite] bg-gold-400" />
          </div>
        </div>
        <SceneIndicator scenes={HOME_SCENES.map(({ id, eyebrow, title }) => ({ id, eyebrow, title }))} />
      </CinematicScene>

      <CinematicScene
        id="our-company"
        eyebrow={rest[0].eyebrow}
        title={rest[0].title}
        description={rest[0].description}
        videoSrc={rest[0].video}
        poster={rest[0].poster}
        align={rest[0].align}
        tint={rest[0].tint}
      >
        <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-px bg-white/10 text-left sm:grid-cols-4">
          {[
            { term: 'Founded', value: '2018' },
            { term: 'Companies', value: '3' },
            { term: 'Foundation', value: '1' },
            { term: 'Sectors', value: '4' },
          ].map((stat) => (
            <div key={stat.term} className="bg-black/80 px-6 py-6 backdrop-blur-sm">
              <dt className="text-[10px] uppercase tracking-[0.18em] text-white/45">{stat.term}</dt>
              <dd className="mt-2 font-serif text-3xl font-light text-gold-300">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </CinematicScene>

      {entityScenes.map((scene) => (
        <CinematicScene
          key={scene.id}
          id={scene.id}
          eyebrow={scene.eyebrow}
          title={scene.title}
          description={scene.description}
          videoSrc={scene.video}
          poster={scene.poster}
          link={scene.link}
          align={scene.align}
          tint={scene.tint}
        />
      ))}

      <CinematicScene
        id="leadership"
        eyebrow="Leadership"
        title="Guided by experience."
        statement="The people leading Orakzai Group and its companies will be presented here."
        poster="https://images.pexels.com/photos/5849505/pexels-photo-5849505.jpeg?auto=compress&cs=tinysrgb&w=2000"
        align="center"
        variant="statement"
      >
        <div className="mt-10 animate-fade-up" style={{ animationDelay: '440ms' }}>
          <Link
            href="/leadership"
            className="group inline-flex items-center gap-3 border-b border-gold-500/50 pb-2 text-sm uppercase tracking-[0.18em] text-gold-300 transition-colors hover:border-gold-300 hover:text-gold-200"
          >
            Leadership pages
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </CinematicScene>

      <section id="group-index" className="relative bg-black py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-widest2 text-gold-400">
              Group Index
            </p>
            <h2 className="mt-6 max-w-2xl font-serif text-4xl font-light leading-[1.12] text-white md:text-5xl">
              Explore the group
            </h2>
          </Reveal>
          <div className="mt-14">
            {[
              { name: 'Orakzai Bond', href: 'https://orakzaibond.com', sector: 'Digital Finance' },
              { name: 'Orakzai Foundation', href: 'https://www.orakzai.org', sector: 'Philanthropy' },
              { name: 'Shamim Forever', href: 'https://shamimforever.com', sector: 'Luxury & Lifestyle' },
              { name: 'OkzByte', href: 'https://okzbyte.com', sector: 'Technology' },
              { name: 'OrakzaiX', href: '#orakzaix', sector: 'Group Venture' },
            ].map((entity, i) => (
              <Reveal key={entity.name} delay={i * 60}>
                <a
                  href={entity.href}
                  target={entity.href.startsWith('http') ? '_blank' : undefined}
                  rel={entity.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group grid grid-cols-12 items-center border-t border-white/10 py-7 transition-colors last:border-b hover:bg-white/[0.03]"
                >
                  <span className="col-span-1 pl-1 text-sm text-white/30">{String(i + 1).padStart(2, '0')}</span>
                  <span className="col-span-7 font-serif text-2xl font-light text-white transition-colors group-hover:text-gold-300 sm:text-3xl">
                    {entity.name}
                  </span>
                  <span className="col-span-3 text-xs uppercase tracking-[0.14em] text-white/40">
                    {entity.sector}
                  </span>
                  <span className="col-span-1 flex justify-end pr-2">
                    <ArrowUpRight className="h-5 w-5 text-white/30 transition-all group-hover:text-gold-300" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
