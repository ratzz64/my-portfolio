import type { ReactElement } from 'react'
import type { ProjectCategory } from '../../types/content'
import { categoryLabel } from '../../lib/categories'

/**
 * Auto-generated "technical figure" thumbnail used when a project has no
 * image. Each category gets its own line drawing on the drafting grid.
 */
const S = { stroke: 'var(--c-line-strong)', strokeWidth: 2, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
const T = { ...S, stroke: 'var(--c-trace)' }
const D = { stroke: 'var(--c-datum)', strokeWidth: 1.25, fill: 'none', strokeDasharray: '4 4' }

const drawings: Record<ProjectCategory, ReactElement> = {
  robotics: (
    <g>
      <path {...S} d="M120 176h80M132 176v-12h56v12" />
      <path {...T} d="M160 164l-34-56 76-30" />
      <path {...S} d="M202 78l22 -6M202 78l18 14M224 72l10 4M220 92l8 8" />
      <circle cx="160" cy="164" r="7" {...T} fill="var(--c-bg)" />
      <circle cx="126" cy="108" r="7" {...T} fill="var(--c-bg)" />
      <circle cx="202" cy="78" r="6" {...T} fill="var(--c-bg)" />
      <path {...D} d="M160 120a44 44 0 0 0 -24 8" />
      <text x="96" y="122" fill="var(--c-datum)" fontSize="11" fontFamily="IBM Plex Mono, monospace">θ₁</text>
    </g>
  ),
  embedded: (
    <g>
      <rect x="115" y="55" width="90" height="90" rx="3" {...S} fill="var(--c-bg)" />
      {[70, 85, 100, 115, 130].map((y) => (
        <g key={y}>
          <path {...S} d={`M115 ${y}h-16`} />
          <path {...S} d={`M205 ${y}h16`} />
        </g>
      ))}
      {[130, 145, 160, 175, 190].map((x) => (
        <g key={x}>
          <path {...S} d={`M${x} 55v-14`} />
          <path {...S} d={`M${x} 145v14`} />
        </g>
      ))}
      <rect x="135" y="75" width="50" height="50" rx="2" {...T} />
      <circle cx="125" cy="65" r="3" fill="var(--c-trace)" />
      <text x="160" y="104" textAnchor="middle" fill="var(--c-trace)" fontSize="12" fontFamily="IBM Plex Mono, monospace">MCU</text>
    </g>
  ),
  electronics: (
    <g>
      <path {...S} d="M60 100h40" />
      <path {...T} d="M100 100l6-12 12 24 12-24 12 24 12-24 6 12" />
      <path {...S} d="M160 100h34M194 76v48M206 76v48M206 100h54v40M244 140h32M250 148h20M256 156h8" />
      <path {...S} d="M60 100v40M48 140h24M54 132v16" />
      <text x="130" y="76" textAnchor="middle" fill="var(--c-datum)" fontSize="11" fontFamily="IBM Plex Mono, monospace">R1</text>
      <text x="200" y="68" textAnchor="middle" fill="var(--c-datum)" fontSize="11" fontFamily="IBM Plex Mono, monospace">C1</text>
    </g>
  ),
  pcb: (
    <g>
      <rect x="70" y="40" width="180" height="120" rx="8" {...S} />
      <circle cx="86" cy="56" r="5" {...S} />
      <circle cx="234" cy="144" r="5" {...S} />
      <path {...T} d="M100 140v-30l20-20h40M180 70h30l16 16v30M150 140l20-20h56" />
      {[
        [100, 140],
        [160, 90],
        [180, 70],
        [226, 116],
        [150, 140],
        [226, 120],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" {...T} fill="var(--c-bg)" />
      ))}
      <rect x="112" y="56" width="40" height="22" rx="2" {...S} />
    </g>
  ),
  programming: (
    <g fontFamily="IBM Plex Mono, monospace">
      <text x="72" y="118" fill="var(--c-line-strong)" fontSize="56">{'{'}</text>
      <text x="222" y="118" fill="var(--c-line-strong)" fontSize="56">{'}'}</text>
      {[
        [110, 70, 70],
        [122, 88, 90],
        [122, 106, 54],
        [110, 124, 80],
        [110, 142, 40],
      ].map(([x, y, w], i) => (
        <rect key={i} x={x} y={y} width={w} height="7" rx="2" fill={i === 1 ? 'var(--c-trace)' : 'var(--c-line-strong)'} />
      ))}
      <rect x="156" y="140" width="8" height="12" fill="var(--c-datum)" />
    </g>
  ),
  automation: (
    <g>
      <path {...S} d="M70 40v120M250 40v120" />
      {[62, 100, 138].map((y, i) => (
        <g key={y}>
          <path {...S} d={`M70 ${y}h40M124 ${y}h52M198 ${y}h52`} />
          <path {...(i === 0 ? T : S)} d={`M110 ${y - 10}v20M124 ${y - 10}v20`} />
          <path {...(i === 0 ? T : S)} d={`M182 ${y - 9}a10 10 0 0 0 0 18M192 ${y - 9}a10 10 0 0 1 0 18`} />
        </g>
      ))}
      <text x="117" y="46" textAnchor="middle" fill="var(--c-datum)" fontSize="10" fontFamily="IBM Plex Mono, monospace">I0.0</text>
      <text x="187" y="46" textAnchor="middle" fill="var(--c-datum)" fontSize="10" fontFamily="IBM Plex Mono, monospace">Q0.0</text>
    </g>
  ),
  simulation: (
    <g>
      <path {...S} d="M70 40v120h190" />
      <path {...D} d="M70 86h190" />
      <path {...T} d="M70 160h20c20 0 24-92 46-90s26 26 44 20 28-6 80-4" />
      <text x="256" y="80" textAnchor="end" fill="var(--c-datum)" fontSize="10" fontFamily="IBM Plex Mono, monospace">setpoint</text>
      <text x="262" y="174" textAnchor="end" fill="var(--c-faint)" fontSize="10" fontFamily="IBM Plex Mono, monospace">t</text>
    </g>
  ),
}

export function ProjectThumb({ category, index = 1, className = '' }: { category: ProjectCategory; index?: number; className?: string }) {
  return (
    <div className={`sheet-grid relative aspect-[16/10] w-full overflow-hidden bg-bg ${className}`}>
      <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" role="img" aria-label={`${categoryLabel(category)} illustration`}>
        {drawings[category]}
      </svg>
      <span className="absolute bottom-2 left-3 font-mono text-[0.65rem] tracking-wide text-faint uppercase">
        Fig. {String(index).padStart(2, '0')} · {categoryLabel(category)}
      </span>
    </div>
  )
}
