// Illustrative SVG charts, drawn in code so they stay sharp and editable.

// Smooth path through points using Catmull-Rom → cubic Bézier.
export function smoothPath(pts) {
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0]},${p2[1]}`
  }
  return d
}

// Map [hour, value 0–100] to SVG coordinates.
const scale = (w, h) => ([hr, v]) => [+((hr / 24) * w).toFixed(1), +(h - (v / 100) * h).toFixed(1)]

const BASELINE = [[0, 27], [2.5, 23], [5, 33], [7, 42], [9, 50], [10.5, 52], [12.5, 47], [15, 48], [16.5, 53], [17.5, 62], [19, 98], [20.5, 82], [22, 65], [24, 36]]
const OPTIMISED = [[0, 27], [2.5, 23], [5, 34], [7, 46], [9, 62], [10.5, 66], [14, 66], [16, 63], [17.5, 60], [19, 60], [20.5, 61], [22, 52], [24, 36]]

export function TodChart() {
  const W = 1200, H = 300
  const s = scale(W, H)
  const base = BASELINE.map(s)
  const opt = OPTIMISED.map(s)
  const x = (hr) => (hr / 24) * W
  const peak = s([19, 98])
  const shaved = s([19, 60])
  return (
    <div className="tod-chart">
      <span className="tod-unit">kW</span>
      <svg viewBox={`0 0 ${W} ${H + 40}`} role="img" aria-label="Illustrative daily load curve: optimised load moves into solar hours and the evening peak is shaved">
        <defs>
          <linearGradient id="optFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00A676" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#00A676" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <rect x={x(9)} y="0" width={x(17) - x(9)} height={H} fill="#00A676" opacity="0.1" />
        <rect x={x(18)} y="0" width={x(22) - x(18)} height={H} fill="#0E1B2C" opacity="0.08" />
        <path d={`${smoothPath(opt)} L${W},${H} L0,${H} Z`} fill="url(#optFill)" />
        <path d={smoothPath(base)} fill="none" stroke="#5B6B7A" strokeWidth="2" strokeDasharray="5 6" />
        <path d={smoothPath(opt)} fill="none" stroke="#00A676" strokeWidth="3.5" />
        <line x1={peak[0]} y1={peak[1]} x2={shaved[0]} y2={shaved[1]} stroke="#F2A93B" strokeWidth="2.5" />
        <circle cx={peak[0]} cy={peak[1]} r="7" fill="#F2A93B" />
        <line x1="0" y1={H} x2={W} y2={H} stroke="#E2E5DC" />
        <text x={x(12.5)} y="78" className="svg-mono green" textAnchor="middle">Load moved into solar hours</text>
        {[0, 6, 12, 18, 24].map((h) => (
          <text key={h} x={x(h)} y={H + 30} className="svg-mono" textAnchor={h === 0 ? 'start' : h === 24 ? 'end' : 'middle'}>
            {String(h).padStart(2, '0')}:00
          </text>
        ))}
      </svg>
      <span className="band-label solar" style={{ '--p': 9 / 24 }}>Solar hours</span>
      <span className="band-label peak" style={{ '--p': 18 / 24 }}>
        Peak hours<em>Peak shaved</em>
      </span>
    </div>
  )
}

export function SizingCurve() {
  return (
    <svg className="sizing-curve" viewBox="0 0 380 200" role="img" aria-label="Illustrative saving curve flattening at the recommended size">
      <line x1="30" y1="10" x2="30" y2="150" stroke="#24364B" />
      <line x1="30" y1="150" x2="370" y2="150" stroke="#A9B4C0" />
      <path d="M30,150 C90,60 130,30 175,22 S300,8 370,6" fill="none" stroke="#00A676" strokeWidth="2.5" />
      <line x1="175" y1="24" x2="175" y2="150" stroke="#5B6B7A" strokeDasharray="3 4" />
      <circle cx="175" cy="22" r="5" fill="#F7F8F3" stroke="#0E1B2C" strokeWidth="1.5" />
      <text className="svg-mono sm" x="188" y="44">Recommended size:</text>
      <text className="svg-mono sm" x="188" y="58">where adding more</text>
      <text className="svg-mono sm" x="188" y="72">stops paying back</text>
      <text className="svg-mono sm muted" x="30" y="170">Battery or solar size →</text>
      <text className="svg-mono sm muted" x="30" y="186">Illustrative</text>
      <text className="svg-mono sm muted" transform="translate(16,140) rotate(-90)">Annual saving (₹) →</text>
    </svg>
  )
}

export function LoadShape({ points }) {
  const W = 360, H = 80
  const pts = points.map(([hr, v]) => [+((hr / 24) * W).toFixed(1), +(H - (v / 100) * H).toFixed(1)])
  return (
    <svg className="load-shape" viewBox={`-2 0 ${W + 4} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={smoothPath(pts)} fill="none" stroke="#00A676" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
