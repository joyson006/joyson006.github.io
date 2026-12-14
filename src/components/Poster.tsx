import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each Original, built from the project's own architecture. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'shield' && (
          <g transform="translate(232 40)" fill="none" stroke={a} strokeOpacity="0.85">
            <path d="M58 0 L116 22 V78 C116 120 90 146 58 160 C26 146 0 120 0 78 V22 Z" strokeWidth="2" />
            <path d="M58 16 L102 33 V78 C102 111 82 132 58 144 C34 132 14 111 14 78 V33 Z" strokeWidth="1" strokeOpacity="0.4" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="30" x2={i % 2 ? 72 : 86} y1={56 + i * 14} y2={56 + i * 14} strokeWidth="3" strokeLinecap="round" strokeOpacity={0.35 + i * 0.1} />
            ))}
            <path d="M40 124 l12 12 l26 -28" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {project.motif === 'layers' && (
          <g fill="none" stroke={a}>
            {['GOLD', 'SILVER', 'BRONZE'].map((label, i) => (
              <g key={label} transform={`translate(0 ${i * 52})`}>
                <path d={`M${226 - i * 10} 58 h${120 + i * 20} l-24 34 h-${120 + i * 20} z`} strokeWidth="2" strokeOpacity={0.9 - i * 0.22} fill={a} fillOpacity={0.14 - i * 0.04} />
                <text x={238 - i * 10} y="80" fontFamily="Inter" fontSize="10" letterSpacing="3" fill={a} stroke="none" fillOpacity={0.9 - i * 0.2}>{label}</text>
              </g>
            ))}
            <path d="M172 250 C 190 210, 200 200, 214 186" strokeWidth="2" strokeOpacity="0.5" strokeDasharray="6 6" />
            <circle cx="168" cy="254" r="7" fill={a} fillOpacity="0.8" stroke="none" />
          </g>
        )}
        {project.motif === 'migrate' && (
          <g fill="none" stroke={a}>
            <rect x="188" y="62" width="62" height="86" rx="8" strokeWidth="1.6" strokeOpacity="0.45" strokeDasharray="5 5" />
            {[0, 1, 2].map((i) => (
              <line key={i} x1="200" x2="238" y1={84 + i * 20} y2={84 + i * 20} strokeWidth="3" strokeLinecap="round" strokeOpacity="0.3" />
            ))}
            <path d="M258 105 h34 m-10 -9 l10 9 l-10 9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="302" y="50" width="70" height="110" rx="10" strokeWidth="2" strokeOpacity="0.9" fill={a} fillOpacity="0.1" />
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1="316" x2={i % 2 ? 348 : 358} y1={76 + i * 20} y2={76 + i * 20} strokeWidth="3" strokeLinecap="round" strokeOpacity={0.5 + i * 0.1} />
            ))}
          </g>
        )}
        {project.motif === 'chat' && (
          <g fill="none" stroke={a}>
            <path d="M200 58 h120 a12 12 0 0 1 12 12 v38 a12 12 0 0 1 -12 12 h-84 l-20 16 v-16 h-16 a12 12 0 0 1 -12 -12 v-38 a12 12 0 0 1 12 -12 z" strokeWidth="2" strokeOpacity="0.9" fill={a} fillOpacity="0.1" />
            <line x1="210" x2="300" y1="80" y2="80" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.6" />
            <line x1="210" x2="270" y1="98" y2="98" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.4" />
            <path d="M262 150 h98 a10 10 0 0 1 10 10 v28 a10 10 0 0 1 -10 10 h-98 a10 10 0 0 1 -10 -10 v-28 a10 10 0 0 1 10 -10 z" strokeWidth="1.6" strokeOpacity="0.5" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={272 + i * 22} y={186 - (10 + ((i * 7) % 16))} width="12" height={10 + ((i * 7) % 16)} rx="2" fill={a} fillOpacity="0.55" stroke="none" />
            ))}
            <path d="M356 44 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" fill={a} fillOpacity="0.9" stroke="none" />
          </g>
        )}
        {project.motif === 'flow' && (
          <g fill="none" stroke={a}>
            <g transform="translate(186 96) scale(1.15)" fontFamily="Inter" fontSize="10" fill={a} stroke="none" letterSpacing="2">
              <circle cx="16" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" />
              <path d="M34 16 h46" stroke={a} strokeWidth="2" />
              <circle cx="96" cy="16" r="16" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.8" />
              <path d="M112 8 l38 -22 M112 24 l38 22" stroke={a} strokeWidth="2" strokeOpacity="0.6" />
              <circle cx="166" cy="-18" r="10" fill={a} fillOpacity="0.8" />
              <circle cx="166" cy="50" r="10" fill="none" stroke={a} strokeWidth="2" strokeOpacity="0.5" />
            </g>
          </g>
        )}
        {project.motif === 'tenants' && (
          <g fill="none" stroke={a}>
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={196 + c * 44}
                  y={50 + r * 44}
                  width="34"
                  height="34"
                  rx="7"
                  strokeWidth="1.6"
                  strokeOpacity={0.25 + ((r + c) % 3) * 0.25}
                  fill={(r + c) % 4 === 0 ? a : 'none'}
                  fillOpacity="0.25"
                />
              )),
            )}
            <path d="M188 200 h190" strokeWidth="2" strokeOpacity="0.7" />
            <path d="M188 214 h190" strokeWidth="1" strokeOpacity="0.35" />
            <path d="M188 228 h190" strokeWidth="1" strokeOpacity="0.2" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small fictional platform mark used in the nav and on cards. */
