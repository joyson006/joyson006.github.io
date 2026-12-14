import { useRef } from 'react';
import { motion } from 'framer-motion';
import { achievements, certifications } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';
import { RailButtons } from './Rail';

export default function Achievements() {
  const rail = useRef<HTMLDivElement>(null);
  const issuers = Array.from(new Set(certifications.map((c) => c.issuer)));

  return (
    <>
      <SectionHeading kicker="Awards season" title="Top Moments" />

      <div className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [perspective:1400px]">
        {achievements.map((a, i) => (
          <motion.div
            key={a.id}
            className="h-full"
            initial={{ opacity: 0, y: 50, rotateX: 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: EASE }}
          >
            <Tilt max={6} className="group h-full rounded-2xl">
              {/* Every block below has a fixed height, so all cards line up whatever the title length. */}
              <article className="relative flex h-full flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] px-6 pb-6 pt-7 text-center ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_30px_60px_-24px_rgba(217,180,106,0.35)] group-hover:ring-[#d9b46a]/60">
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9b46a]/70 to-transparent" />
                <div aria-hidden className="absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#d9b46a]/10 blur-3xl transition duration-700 group-hover:bg-[#d9b46a]/25" />
                <div aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent opacity-0 transition-all duration-1000 ease-out group-hover:left-[120%] group-hover:opacity-100" />

                <div className="relative flex h-36 w-full items-center justify-center">
                  {a.badge ? (
                    <img
                      src={a.badge}
                      alt={`${a.title} badge`}
                      loading="lazy"
                      className="h-full w-auto max-w-[70%] object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.55)] transition duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.07]"
                    />
                  ) : (
                    <span aria-label="5 stars" className="text-[2rem] leading-none tracking-[0.12em] text-[#d9b46a] transition duration-500 group-hover:scale-110">
                      ★★★★★
                    </span>
                  )}
                </div>

                <p className="relative mt-5 flex h-4 items-center text-[10px] font-bold uppercase tracking-[0.28em] text-[#d9b46a]">
                  {a.laurel}
                </p>
                <h3 className="relative mt-3 flex h-[4.8rem] w-full items-center justify-center font-display text-[1.5rem] leading-[1.06] tracking-wide text-bone [text-wrap:balance]">
                  {a.title}
                </h3>
                <p className="relative mt-3 flex h-4 items-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d9b46a]">{a.org}</p>
                <p className="relative mt-3 flex h-10 items-start justify-center text-[13px] leading-snug text-bone/70">{a.detail}</p>
                <a
                  href={a.link || undefined}
                  target={a.link ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-disabled={!a.link}
                  data-cursor={a.link ? 'link' : undefined}
                  className={`relative mt-4 inline-flex min-h-10 items-center gap-1 text-xs font-semibold tracking-wide text-bone underline decoration-[#d9b46a]/60 underline-offset-4 transition ${a.link ? 'hover:decoration-[#d9b46a]' : 'cursor-default'}`}
                >
                  View certificate ↗
                </a>
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* certifications rail */}
      <div className="mt-16">
        <div className="gutter mb-2 flex flex-wrap items-end justify-between gap-2">
          <h3 className="font-sans text-lg font-semibold text-bone sm:text-2xl">
            Certified <span className="text-mist">· {certifications.length} credentials</span>
          </h3>
          <p className="text-xs text-smoke">{issuers.join(' · ')}</p>
        </div>
        <div className="group/rail relative">
          <div ref={rail} className="rail gutter flex snap-x gap-3 overflow-x-auto py-5">
            {certifications.map((c, i) => (
              <motion.a
                key={c.name}
                href={c.link}
                target={c.link ? '_blank' : undefined}
                rel="noreferrer"
                data-cursor={c.link ? 'link' : undefined}
                className="group relative flex w-[230px] shrink-0 snap-start flex-col justify-between rounded-xl bg-ink-2 p-4 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-white/30"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.04, ease: EASE }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">{c.issuer}</span>
                  {c.link && <span className="text-sm text-smoke transition group-hover:text-bone">↗</span>}
                </div>
                <p className="mt-6 text-sm font-medium leading-snug text-bone">{c.name}</p>
              </motion.a>
            ))}
          </div>
          <RailButtons rail={rail} />
        </div>
      </div>
    </>
  );
}
