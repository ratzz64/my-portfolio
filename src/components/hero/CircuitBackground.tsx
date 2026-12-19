import { useEffect, useState } from 'react'

type Pt = [number, number]

/**
 * PCB-style traces drawn on the drafting grid, with small "signal pulses"
 * travelling along them. Purely decorative (aria-hidden). Pulses are skipped
 * for visitors who prefer reduced motion.
 */
const traces: Pt[][] = [
  [[1240, 92], [1010, 92], [970, 132], [800, 132]],
  [[1240, 168], [1060, 168], [1012, 216], [880, 216], [850, 246]],
  [[1240, 430], [1090, 430], [1040, 480], [905, 480]],
  [[1240, 540], [990, 540], [930, 600], [700, 600]],
  [[1240, 640], [1120, 640], [1080, 680], [780, 680], [744, 716]],
  [[650, 760], [650, 690], [690, 650], [800, 650]],
  [[930, -20], [930, 52], [970, 92]],
  [[780, -20], [780, 36], [740, 76], [610, 76]],
  [[500, 760], [500, 716], [540, 676], [590, 676]],
  [[1170, -20], [1170, 300], [1130, 340], [1080, 340]],
  [[860, 300], [960, 300]],
  [[860, 372], [960, 372]],
]

const toPath = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')
const lengthOf = (pts: Pt[]) => pts.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - pts[i][0], y - pts[i][1]), 0)

const pulsed = [0, 2, 3, 5, 7, 9]

export function CircuitBackground() {
  const [animate, setAnimate] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setAnimate(!mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="sheet-grid absolute inset-0" />
      <svg
        className="absolute inset-x-0 top-16 bottom-0 hidden h-[calc(100%-4rem)] w-full md:block md:[mask-image:linear-gradient(to_right,transparent_15%,black_60%)]"
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* IC footprint */}
        <g stroke="var(--c-line-strong)" strokeWidth="1.25">
          <rect x="960" y="270" width="110" height="130" rx="3" fill="var(--c-bg)" />
          {[290, 314, 338, 362, 386].map((y) => (
            <g key={y}>
              <path d={`M960 ${y}h-14`} />
              <path d={`M1070 ${y}h14`} />
            </g>
          ))}
          <circle cx="976" cy="286" r="3" fill="var(--c-line-strong)" stroke="none" />
        </g>
        <text x="1015" y="340" textAnchor="middle" fill="var(--c-faint)" fontFamily="IBM Plex Mono, monospace" fontSize="12">
          U1
        </text>

        {/* Traces + pads */}
        <g stroke="var(--c-line-strong)" strokeWidth="2" strokeLinejoin="round">
          {traces.map((t, i) => (
            <path key={i} d={toPath(t)} />
          ))}
        </g>
        <g stroke="var(--c-line-strong)" strokeWidth="2" fill="var(--c-bg)">
          {traces.map((t, i) => {
            const [x, y] = t[t.length - 1]
            return <circle key={i} cx={x} cy={y} r="5" />
          })}
        </g>

        {/* Mounting hole + vias */}
        <g stroke="var(--c-line-strong)" strokeWidth="1.25">
          <circle cx="1130" cy="590" r="14" />
          <circle cx="1130" cy="590" r="7" strokeDasharray="2 3" />
          <circle cx="880" cy="160" r="4" />
          <circle cx="1100" cy="500" r="4" />
        </g>

        {/* Signal pulses */}
        {animate &&
          pulsed.map((i, n) => {
            const t = traces[i]
            const len = lengthOf(t)
            return (
              <path key={i} d={toPath(t)} stroke="var(--c-trace)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={`26 ${len + 60}`} strokeDashoffset="26">
                <animate attributeName="stroke-dashoffset" from="26" to={-len} dur={`${3.2 + (n % 3) * 1.1}s`} begin={`${n * 0.7}s`} repeatCount="indefinite" />
              </path>
            )
          })}

        {/* Dimension annotation, the one place the datum colour appears */}
        <g stroke="var(--c-datum)" strokeWidth="1" opacity="0.75">
          <path d="M960 432v26M1070 432v26M960 450h110" />
          <path d="M960 450l8-4v8zM1070 450l-8-4v8z" fill="var(--c-datum)" />
        </g>
        <text x="1015" y="444" textAnchor="middle" fill="var(--c-datum)" opacity="0.85" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          11.0
        </text>
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg" />
    </div>
  )
}
