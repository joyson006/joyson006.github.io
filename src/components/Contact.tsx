import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';

/** Closing "Contact Me" section: email and LinkedIn. */
export default function Contact() {
  return (
    <footer id="contact" aria-label="Contact me" className="relative border-t border-white/10 py-16 sm:py-24">
      <SectionHeading kicker="End credits" title="Contact Me" />
      <div className="gutter">
        <motion.div
          className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-2"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {/* Email is shown as plain text — not a link. */}
          <div className="glass flex min-h-[92px] flex-col justify-center rounded-xl px-6 py-5">
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-crimson-2">Email</span>
            <span className="mt-2 break-all text-base font-semibold text-bone sm:text-lg">{profile.email}</span>
          </div>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            data-cursor="link"
            className="glass group flex min-h-[92px] flex-col justify-center rounded-xl px-6 py-5 transition hover:-translate-y-0.5 hover:bg-white/10"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-crimson-2">Connect</span>
            <span className="mt-2 text-base font-semibold text-bone sm:text-lg">
              LinkedIn <span className="text-smoke transition group-hover:text-bone">↗</span>
            </span>
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
