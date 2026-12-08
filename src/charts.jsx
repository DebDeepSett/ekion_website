// Drawings: live dispatch panel, icons, pictograms, small charts and the
// feature illustrations (standalone SVGs in src/assets/illustrations).
import { useEffect, useState } from 'react'
import peak from './assets/illustrations/peak.svg?raw'
import shift from './assets/illustrations/shift.svg?raw'
import self from './assets/illustrations/self.svg?raw'
import smart from './assets/illustrations/smart.svg?raw'
import build from './assets/illustrations/build.svg?raw'
import flex from './assets/illustrations/flex.svg?raw'
import anom from './assets/illustrations/anom.svg?raw'
import mv from './assets/illustrations/mv.svg?raw'

const ILLUSTRATIONS = { peak, shift, self, smart, build, flex, anom, mv }

/* ---------- feature illustrations ---------- */
export function Illustration({ name, className = 'im', ...rest }) {
  return <div className={className} {...rest} dangerouslySetInnerHTML={{ __html: ILLUSTRATIONS[name] }} />
}

/* ---------- line icons (24×24) ---------- */
const P = '#3f9e6f'
const ICONS = {
  down: '<path d="M3 20c3 0 4-13 9-13s6 13 9 13"/><path d="M5 12h14" stroke-dasharray="2 2.5"/>',
  rupee: '<path d="M6 4h12M6 8.5h12M6 4h3.5a4.5 4.5 0 010 9H6l8 7.5"/>',
  bolt: '<rect x="4" y="3" width="10" height="18" rx="2"/><path d="M9.5 8l-2 3.5h3l-2 3.5M14 10h2.5a1.5 1.5 0 011.5 1.5V16a1.5 1.5 0 003 0v-5"/>',
  check: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  clock: '<path d="M12 7v5l3 2"/><path d="M20 12a8 8 0 11-2.3-5.7M20 4v4h-4"/>',
  sun: '<path d="M4 9h16l-2 8H6zM9.5 9L9 17M14.5 9l.5 8M5 13h14M12 17v4M8 21h8"/>',
  build: '<path d="M3 20V9l6 3V9l6 3V5h3v15zM7 16h2M12 16h2"/>',
  pulse: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  alert: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
}

export function Icon({ name, small }) {
  return (
    <span className={small ? 'ic sm' : 'ic'}>
      <svg viewBox="0 0 24 24" fill="none" stroke={P} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
    </span>
  )
}

/* ---------- use-case charts (300×130) ---------- */
const PL = 'rgba(63,158,111,.18)', TE = '#5b6a7a', PK = '#c4811f', PP = 'rgba(120,130,140,.18)', GR = '#9aa4b0', D = 'stroke-dasharray="4 3"'
const t = (x, y, s, c, a) => `<text x="${x}" y="${y}" ${c === 'k' ? 'class="k"' : c ? `fill="${c}"` : ''}${a ? ` text-anchor="${a}"` : ''}>${s}</text>`
const xl = (a) => { const n = a.length - 1; return a.map((s, i) => t(i * 300 / n, 118, s, 0, i ? (i === n ? 'end' : 'middle') : 'start')).join('') }
const p = (d, s, f, w, x) => `<path d="${d}" fill="${f || 'none'}" stroke="${s || 'none'}" stroke-width="${w || 2}" ${x || ''}/>`
const R = (x, y, w, h, f, x2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}" ${x2 || ''}/>`
const AX = p('M0 100H300', GR, 0, 1)

const CHARTS = {
  bess: () => R(20, 68, 50, 32, '#e4e6ea', `stroke="${GR}"`) + R(130, 56, 50, 44, P) + R(130, 34, 50, 22, TE) + R(130, 20, 50, 14, PK)
    + p('M45 62V27H118', P, 0, 1.5, D) + p('M122 27l-7-3.5v7z', P, P, 1) + t(28, 18, 'Gain', P) + t(190, 30, 'Flexibility', 'k')
    + t(190, 48, 'Reserve services', 'k') + t(190, 82, 'Arbitrage', 'k') + AX + t(45, 114, 'Single market', 0, 'middle') + t(155, 114, 'Stacked by TakaOS', 0, 'middle'),
  fleet: () => p('M0 98C12 92 22 34 44 30S80 96 120 99', GR, PP, 1.5, D) + p('M0 100C8 96 14 58 30 56H212C226 56 236 96 246 100Z', P, PL)
    + p('M0 56H300', 'currentColor', 0, 1.5, D) + t(60, 40, 'Unmanaged', PK) + t(80, 82, 'Managed charging', P)
    + t(300, 50, 'Contracted power', 'k', 'end') + xl(['16h', '20h', '0h', '4h', '8h']),
  wf: () => {
    const s = [[12, 10, PK, 'Solar'], [24, 12, P, 'Charging'], [36, 10, TE, 'Battery'], [46, 8, '#8cc9a8', 'Peaks']]
    return R(8, 12, 30, 88, '#e4e6ea', `stroke="${GR}"`) + s.map((v, i) => R(56 + i * 48, v[0], 30, v[1], v[2]) + t(71 + i * 48, 114, v[3], 0, 'middle')).join('')
      + R(248, 52, 30, 48, '#1f7a50') + p('M38 12H292', GR, 0, 1, 'stroke-dasharray="2 3"') + t(292, 8, 'Savings', P, 'end')
      + t(23, 114, 'Current', 0, 'middle') + t(263, 114, 'Managed', 0, 'middle')
  },
}

export function Chart({ name }) {
  return (
    <div className="gr">
      <svg viewBox="0 0 300 130" aria-hidden="true" dangerouslySetInnerHTML={{ __html: CHARTS[name]() }} />
    </div>
  )
}

/* ---------- "Why now" illustrations ---------- */
const Axis = () => <line className="ln" x1="46" y1="112" x2="346" y2="112" />
const Kicker = ({ children }) => <text className="m" x="21" y="34" fontSize="11.5" letterSpacing="3">{children}</text>
const Caption = ({ children }) => <text className="k" x="21" y="147" fontSize="13">{children}</text>

const SHIFT_ART = {
  fleet: (
    <svg className="il" viewBox="0 0 394 160" role="img" aria-label="Illustrative: a fleet multiplies site consumption two to three times">
      <defs>
        <linearGradient id="ilf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4aa57a" stopOpacity=".28" /><stop offset="1" stopColor="#4aa57a" stopOpacity=".06" />
        </linearGradient>
      </defs>
      <Kicker>EV FLEET · ILLUSTRATIVE</Kicker>
      <Axis />
      <rect x="70" y="94" width="70" height="18" rx="4" fill="#c4cabf" />
      <rect x="170" y="46" width="70" height="66" rx="4" fill="url(#ilf)" stroke="#4aa57a" strokeWidth="2.5" />
      <text x="264" y="84" fontSize="22" fontWeight="500" fill="#4aa57a">×2–3</text>
      <Caption>Consumption ×2–3 with a fleet</Caption>
    </svg>
  ),
  tariff: (
    <svg className="il" viewBox="0 0 394 160" role="img" aria-label="Illustrative: live prices swing around a flat tariff">
      <Kicker>DYNAMIC TARIFF · ILLUSTRATIVE</Kicker>
      <Axis />
      <path className="ds" d="M46 86H346" />
      <polyline points="46,102 71,78 96,106 121,62 146,92 171,54 196,84 221,46 246,76 271,40 296,70 321,36 346,58"
        fill="none" stroke="#4aa57a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <Caption>Live prices vs yesterday’s flat tariff</Caption>
    </svg>
  ),
  thermal: (
    <svg className="il" viewBox="0 0 394 160" role="img" aria-label="Illustrative: heating, cooling and refrigeration loads rising">
      <Kicker>THERMAL LOADS · ILLUSTRATIVE</Kicker>
      <Axis />
      <path d="M46 98C80 96 100 100 132 90S176 86 204 76S248 70 276 56S322 46 346 42" fill="none" stroke="#4aa57a" strokeWidth="2.5" strokeLinecap="round" />
      <Caption>Heating, cooling, refrigeration rising</Caption>
    </svg>
  ),
}

export const ShiftArt = ({ name }) => SHIFT_ART[name]

/* ---------- industry pictograms (48×48) ---------- */
const PICS = {
  factory: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 41V22l11 7v-7l11 7v-7l11 7V8h5v33z" /><path d="M12 35h4M23 35h4M34 35h4" /></svg>
  ),
  truck: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M3 13h26v22H3zM29 21h9l7 8v6H29z" /><circle cx="13" cy="37" r="4" fill="#f8f8f4" /><circle cx="37" cy="37" r="4" fill="#f8f8f4" /></svg>
  ),
  charger: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="9" y="6" width="19" height="35" rx="3" /><path d="M28 17h4a4 4 0 014 4v13a3 3 0 006 0V19l-4-4M18 25l-3 7h5l-2 6M14 12h9v8h-9z" /></svg>
  ),
  snow: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5v38M7.5 14.5l33 19M7.5 33.5l33-19" /><circle cx="24" cy="24" r="4" fill="#f8f8f4" /><path d="M19 9l5 4 5-4M19 39l5-4 5 4" /></svg>
  ),
}

export const Pictogram = ({ name }) => <div className="pic">{PICS[name]}</div>

/* ---------- hero: live dispatch panel ---------- */
const START = { s: 386, g: 206, st: 90, b: 480 }
const RANGE = { s: [380, 400, 6], g: [190, 214, 6], st: [88, 91, 1], b: [478, 495, 5] }
const EV_KW = 21, CONTRACTED_KW = 625, RING = 263.9

function useLiveValues() {
  const [v, setV] = useState(START)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const id = setInterval(() => {
      setV((prev) => {
        const next = {}
        for (const k in prev) {
          const [lo, hi, step] = RANGE[k]
          next[k] = Math.max(lo, Math.min(hi, prev[k] + Math.round((Math.random() * 2 - 1) * step)))
        }
        return next
      })
    }, 2000)
    return () => clearInterval(id)
  }, [])
  return v
}

const FLOWS = [
  ['#e0b13a', 7, 5, 'M160 35L228 115'],
  ['#d9534f', 5, 4, 'M160 135H228'],
  ['#8b5cf6', 4, 3, 'M160 235L228 150'],
  ['#6b7280', 8, 5, 'M335 120L400 85'],
  ['#2f5fe0', 3, 2.5, 'M335 155L400 195'],
]

function Node({ x, y, label, color, value }) {
  return (
    <>
      <rect className="nb" x={x} y={y} width="150" height="54" rx="7" />
      <text className="nl" x={x + 14} y={y + 21}>{label}</text>
      <circle cx={x + 132} cy={y + 17} r="6" fill={color} />
      <text className="nv" x={x + 14} y={y + 43}>{value}</text>
    </>
  )
}

export function DispatchPanel() {
  const v = useLiveValues()
  const demand = v.b + EV_KW
  const selfSufficiency = Math.round((demand - v.g) / demand * 100)
  const label = `TakaOS live dispatch: solar ${v.s} kW, grid import ${v.g} kW, storage ${v.st} kW feeding the EMS, which supplies buildings ${v.b} kW and EV charging ${EV_KW} kW. Self-sufficiency ${selfSufficiency}%, self-consumption 100%.`
  const font = 'Space Grotesk,sans-serif'

  return (
    <div className="panel" role="img" aria-label={label}>
      <div className="hd"><span>LIVE DISPATCH</span><span className="live">live</span></div>
      <svg id="flow" viewBox="0 0 560 290" aria-hidden="true">
        <g fill="none">
          {FLOWS.map(([c, wb, wl, d]) => (
            <g key={d}>
              <path className="fb" stroke={c} strokeWidth={wb} d={d} />
              <path className="fl" stroke={c} strokeWidth={wl} d={d} />
            </g>
          ))}
        </g>
        <rect x="228" y="103" width="110" height="66" rx="7" className="ems" fill="#2a1a55" stroke="#8b5cf6" strokeWidth="1.5" />
        <text x="283" y="128" textAnchor="middle" fontSize="19" fontWeight="600" fill="#c4adff" fontFamily={font}>EMS</text>
        <text x="283" y="145" textAnchor="middle" fontSize="11" fill="#b79cff" fontFamily={font}>edge control</text>
        <text x="283" y="161" textAnchor="middle" fontSize="10.5" fill="#b9c9d8" fontFamily={font}>
          {Math.round(v.g / CONTRACTED_KW * 100)}% of contracted
        </text>
        <Node x={10} y={8} label="Solar" color="#e0b13a" value={`${v.s} kW`} />
        <Node x={10} y={108} label="Grid import" color="#d9534f" value={`${v.g} kW`} />
        <Node x={10} y={208} label="Storage · 53%" color="#8b5cf6" value={`${v.st} kW`} />
        <Node x={400} y={58} label="Buildings · 2" color="#6b7280" value={`${v.b} kW`} />
        <Node x={400} y={168} label="EV charging" color="#2f5fe0" value={`${EV_KW} kW`} />
      </svg>
      <svg id="rings" viewBox="0 0 560 170" aria-hidden="true">
        <g fill="none" strokeWidth="11" strokeLinecap="round" transform="rotate(-90)">
          <circle cx="-62" cy="140" r="42" stroke="#25344a" />
          <circle cx="-62" cy="140" r="42" stroke="#8b5cf6" id="ssr" strokeDasharray={`${(selfSufficiency / 100 * RING).toFixed(1)} 264`} />
          <circle cx="-62" cy="420" r="42" stroke="#e0b13a" strokeDasharray="264 264" />
        </g>
        <text className="rv" x="140" y="72">{selfSufficiency}<tspan fontSize="14" fill="#9fb0bf">%</tspan></text>
        <text className="rv" x="420" y="72">100<tspan fontSize="14" fill="#9fb0bf">%</tspan></text>
        <text className="rl" x="140" y="140">SELF-SUFFICIENCY NOW</text>
        <text className="rs" x="140" y="160">of site demand</text>
        <text className="rl" x="420" y="140">SELF-CONSUMPTION NOW</text>
        <text className="rs" x="420" y="160">of solar produced</text>
      </svg>
    </div>
  )
}
