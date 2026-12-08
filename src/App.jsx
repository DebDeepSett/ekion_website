import { useEffect, useRef, useState } from 'react'
import {
  nav, hero, shift, answer, tech, features, useCases, industries, about, contact, footer,
} from './data.js'
import { Chart, DispatchPanel, Icon, Illustration, Pictogram, ShiftArt } from './charts.jsx'

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
const AUTO_ADVANCE_MS = 7000

const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches
const canAnimate = () => !prefersReducedMotion() && 'IntersectionObserver' in window

/* ---------- motion helpers ---------- */

// Restart an illustration's draw-in animation (used when a lever tab is shown again).
function replay(svg) {
  if (!svg || !svg.classList.contains('go')) return
  svg.classList.remove('go')
  svg.classList.add('pre')
  void svg.getBoundingClientRect()
  svg.classList.remove('pre')
  svg.classList.add('go')
}

// Tag the shapes of an illustration so CSS can draw lines, grow bars and fade fills,
// and add a dot that travels along the longest line.
function prepIllustration(svg) {
  if (svg.dataset.prepped) return
  svg.dataset.prepped = '1'
  const NS = 'http://www.w3.org/2000/svg'
  let bi = 0, best = null, bl = 0
  svg.querySelectorAll('path,polyline,polygon,rect,circle,line').forEach((n) => {
    if (n.closest('defs,mask,clipPath')) return
    const tag = n.tagName.toLowerCase()
    const st = n.getAttribute('stroke'), fl = n.getAttribute('fill'), da = n.getAttribute('stroke-dasharray')
    const tf = n.hasAttribute('transform') || n.closest('[transform]')
    const hasS = st && st !== 'none', hasF = fl && fl !== 'none'
    if (tag === 'rect') {
      const w = +n.getAttribute('width'), h = +n.getAttribute('height')
      if (n.getAttribute('rx') === '18' || w >= 700 || tf) return
      if (hasS && da && !hasF) { n.classList.add('a-fade'); n.style.setProperty('--d', (0.6 + bi * 0.05) + 's'); bi++; return }
      if (w <= 70 && h <= 100 && hasF) { n.classList.add('a-bar'); n.style.setProperty('--d', (bi * 0.035) + 's'); bi++; return }
      n.classList.add('a-fade'); n.style.setProperty('--d', '.3s'); return
    }
    if (tag === 'circle') {
      if (tf) return
      n.classList.add('a-pop'); n.style.setProperty('--d', '1.2s')
      if (/#(d99a3a|e8a84a|c4811f)/i.test(fl || '')) n.classList.add('a-beat')
      return
    }
    if (hasS && da) return
    if (hasS && !hasF) {
      let len = 0
      try { len = n.getTotalLength() } catch { /* not measurable */ }
      if (len > 50) {
        n.setAttribute('pathLength', '1'); n.classList.add('a-draw')
        n.style.setProperty('--d', (0.1 + Math.min(len, 400) / 2000) + 's')
        if (len > bl && !tf && tag !== 'line') { bl = len; best = n }
      }
      return
    }
    if (hasF && (tag === 'path' || tag === 'polygon')) {
      if (tf) return
      if (/#d9705f/i.test(fl)) { n.classList.add('a-blink'); return }
      n.classList.add('a-fade'); n.style.setProperty('--d', '.5s')
    }
  })
  if (best && bl > 120) {
    const d = best.tagName.toLowerCase() === 'path'
      ? best.getAttribute('d')
      : 'M' + best.getAttribute('points').trim().replace(/\s+/g, ' L')
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'a-dot')
    const halo = document.createElementNS(NS, 'circle')
    halo.setAttribute('r', '8'); halo.setAttribute('fill', '#3f9e6f'); halo.setAttribute('opacity', '.22')
    const dot = document.createElementNS(NS, 'circle')
    dot.setAttribute('r', '3.6'); dot.setAttribute('fill', '#fff'); dot.setAttribute('stroke', '#3f9e6f'); dot.setAttribute('stroke-width', '2')
    const am = document.createElementNS(NS, 'animateMotion')
    am.setAttribute('dur', Math.max(5, Math.min(10, bl / 45)) + 's'); am.setAttribute('repeatCount', 'indefinite'); am.setAttribute('path', d)
    g.append(halo, dot, am); svg.appendChild(g)
  }
}

// Scroll reveals for cards and illustrations.
function useScrollMotion() {
  useEffect(() => {
    if (!canAnimate()) return
    document.documentElement.classList.add('js')

    const drawIO = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return
      e.target.classList.remove('pre'); e.target.classList.add('go'); drawIO.unobserve(e.target)
    }), { threshold: 0.3 })
    document.querySelectorAll('.im svg').forEach((svg) => {
      prepIllustration(svg)
      if (!svg.classList.contains('go')) { svg.classList.add('pre'); drawIO.observe(svg) }
    })

    const riseIO = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return
      e.target.classList.add('in'); riseIO.unobserve(e.target)
    }), { threshold: 0.1, rootMargin: '0px 0px -5% 0px' })
    document.querySelectorAll('.card,.oc,.benefits>div').forEach((el) => {
      el.style.transitionDelay = ([...el.parentNode.children].indexOf(el) % 4 * 70) + 'ms'
      el.classList.add('rise')
      riseIO.observe(el)
    })

    return () => { drawIO.disconnect(); riseIO.disconnect() }
  }, [])
}

// Nav progress bar and active section link.
function useScrollSpy() {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState(-1)
  useEffect(() => {
    const targets = nav.links.map((l) => document.querySelector(l.href))
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setProgress(max > 0 ? scrollY / max * 100 : 0)
      let cur = -1
      targets.forEach((el, i) => { if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = i })
      setActive(cur)
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return { progress, active }
}

const Next = ({ href, label }) => (
  <a className="nx" href={href}>Next · {label} <span aria-hidden="true">↓</span></a>
)

const Partner = ({ name, href }) => (
  <a className="tk-l" href={href} target="_blank" rel="noopener">{name}</a>
)

/* ---------- sections ---------- */

function Nav() {
  const { progress, active } = useScrollSpy()
  return (
    <nav>
      <i className="prog" style={{ width: progress + '%' }} />
      <div className="w">
        <b>{nav.brand}</b>
        <div className="links">
          {nav.links.map((l, i) => <a key={l.href} href={l.href} className={i === active ? 'on' : undefined}>{l.label}</a>)}
        </div>
        <a className="btn" href="#contact">{nav.cta}</a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header className="hero">
      <div className="w g">
        <div>
          <div className="eb">{hero.eyebrow}</div>
          <h1>{hero.title}<span>{hero.titleAccent}</span></h1>
          <p>{hero.text}</p>
          <div className="chips">{hero.chips.map((c) => <i key={c}>{c}</i>)}</div>
          <a className="btn" href="#contact">{hero.primary}</a> &nbsp; <a className="btn o" href="#shift">{hero.secondary}</a>
        </div>
        <DispatchPanel />
      </div>
    </header>
  )
}

function Shift() {
  return (
    <section className="alt" id="shift">
      <div className="w">
        <h2>{shift.title}</h2>
        <p className="lead">{shift.lead}</p>
        <div className="grid3" style={{ marginTop: 30 }}>
          {shift.cards.map((c) => (
            <div className="card" key={c.title}>
              <h3>{c.title}</h3>
              <ShiftArt name={c.art} />
              <p className="mut">{c.text}</p>
            </div>
          ))}
        </div>
        <Next {...shift.next} />
      </div>
    </section>
  )
}

function Answer() {
  return (
    <section id="answer">
      <div className="w">
        <h2>{answer.title}</h2>
        <p className="lead">{answer.lead}</p>
        <div className="benefits">
          {answer.benefits.map((b) => (
            <div key={b.title}>
              <Icon name={b.icon} />
              <h3>{b.title}</h3>
              <p className="mut">{b.text}</p>
            </div>
          ))}
        </div>
        <Next {...answer.next} />
      </div>
    </section>
  )
}

function Marquee({ items, reverse }) {
  return (
    <div className={reverse ? 'mq-r rev' : 'mq-r'}>
      {items.concat(items).map((n, i) => (
        <span key={i} className={i >= items.length ? 'dup' : undefined} aria-hidden={i >= items.length || undefined}>{n}</span>
      ))}
    </div>
  )
}

function Tech() {
  return (
    <section className="dark" id="tech">
      <div className="w">
        <h2>{tech.title}</h2>
        <p className="lead">{tech.lead} <Partner {...tech.partner} />.</p>
        <div className="grid3" style={{ marginTop: 26 }}>
          {tech.cards.map((c) => (
            <div className="card" key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>
          ))}
        </div>
        <div className="mq-t">{tech.brandsTitle}</div>
        <div className="mq">
          <Marquee items={tech.brands.slice(0, 9)} />
          <Marquee items={tech.brands.slice(9).concat(['+ more'])} reverse />
        </div>
        <Next {...tech.next} />
      </div>
    </section>
  )
}

function Features() {
  const levers = features.levers
  const [cur, setCur] = useState(0)
  const [auto, setAuto] = useState(() => !prefersReducedMotion())
  const [visible, setVisible] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const lvRef = useRef(null)
  const stackRef = useRef(null)

  useEffect(() => {
    if (!canAnimate()) return
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.1) setRevealed(true)
      setVisible(e.intersectionRatio >= 0.3)
    }, { threshold: [0, 0.1, 0.3] })
    io.observe(lvRef.current)
    return () => io.disconnect()
  }, [])

  // Auto-advance while the levers are on screen; any click stops it.
  useEffect(() => {
    if (!auto || !visible) return
    const id = setTimeout(() => setCur((c) => (c + 1) % levers.length), AUTO_ADVANCE_MS)
    return () => clearTimeout(id)
  }, [auto, visible, cur, levers.length])

  useEffect(() => {
    replay(stackRef.current?.children[cur]?.querySelector('svg'))
  }, [cur])

  const cls = ['lv', auto && 'auto', 'rise', revealed && 'in'].filter(Boolean).join(' ')

  return (
    <section id="features">
      <div className="w">
        <h2>{features.title}</h2>
        <p className="lead">{features.lead}</p>
        <div className="lvh">{features.leversTitle}</div>
        <div className={cls} ref={lvRef}>
          <div className="lv-tabs" role="tablist">
            {levers.map((f, i) => (
              <button key={f.title} role="tab" aria-selected={i === cur} className={i === cur ? 'on' : undefined}
                onClick={() => { setAuto(false); setCur(i) }}>
                <Icon name={f.icon} small /><span>{f.title}</span>
              </button>
            ))}
          </div>
          <div className="lv-view">
            <div className="lv-stack" ref={stackRef}>
              {levers.map((f, i) => <Illustration key={f.art} name={f.art} className={i === cur ? 'im on' : 'im'} />)}
            </div>
            <p className="tk">→ {levers[cur].outcome}</p>
          </div>
        </div>
        <div className="lvh" style={{ marginTop: 46 }}>{features.opsTitle}</div>
        <div className="ops">
          {features.ops.map((f) => (
            <div className="oc" key={f.title}>
              <div className="fh"><Icon name={f.icon} small /><h3>{f.title}</h3></div>
              <Illustration name={f.art} />
              <p className="tk">→ {f.outcome}</p>
            </div>
          ))}
        </div>
        <Next {...features.next} />
      </div>
    </section>
  )
}

function UseCases() {
  const items = useCases.items
  const [cur, setCur] = useState(0)
  const [auto, setAuto] = useState(() => !prefersReducedMotion())
  const [visible, setVisible] = useState(false)
  const slRef = useRef(null)

  const slides = () => slRef.current.children
  const go = (i) => {
    const s = slides()
    slRef.current.scrollTo({ left: s[i].offsetLeft - s[0].offsetLeft, behavior: 'smooth' })
    setCur(i)
  }
  const stop = () => setAuto(false)
  const pick = (i) => { stop(); go(i) }

  useEffect(() => {
    const sl = slRef.current
    const onScroll = () => {
      const s = sl.children
      const step = s[1].offsetLeft - s[0].offsetLeft
      setCur(Math.max(0, Math.min(items.length - 1, Math.round(sl.scrollLeft / step))))
    }
    const evs = ['pointerdown', 'touchstart', 'wheel']
    sl.addEventListener('scroll', onScroll, { passive: true })
    evs.forEach((ev) => sl.addEventListener(ev, stop, { passive: true }))
    let io
    if (canAnimate()) {
      io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 })
      io.observe(sl)
    }
    return () => {
      sl.removeEventListener('scroll', onScroll)
      evs.forEach((ev) => sl.removeEventListener(ev, stop))
      io?.disconnect()
    }
  }, [items.length])

  useEffect(() => {
    if (!auto || !visible) return
    const id = setTimeout(() => go((cur + 1) % items.length), AUTO_ADVANCE_MS)
    return () => clearTimeout(id)
  }, [auto, visible, cur, items.length])

  return (
    <section className="alt" id="uses">
      <div className="w">
        <div className="slh">
          <h2>{useCases.title}</h2>
          <div className="slc">
            <button aria-label="Previous use case" onClick={() => pick((cur + items.length - 1) % items.length)}>←</button>
            <button aria-label="Next use case" onClick={() => pick((cur + 1) % items.length)}>→</button>
          </div>
        </div>
        <div className="slt">
          {items.map((u, i) => <button key={u.tab} className={i === cur ? 'on' : undefined} onClick={() => pick(i)}>{u.tab}</button>)}
        </div>
        <div className="sl" id="ucs" ref={slRef}>
          {items.map((u) => (
            <div className="uc" key={u.tab}>
              <Chart name={u.chart} />
              <div>
                <small>Use case · {u.label}</small>
                <h3 style={{ marginTop: 10 }}>{u.title}</h3>
                <p className="sb">{u.who}</p>
                <ul className="ck">{u.points.slice(0, 2).map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
        <div className="dots">{items.map((u, i) => <i key={u.tab} className={i === cur ? 'on' : undefined} />)}</div>
        <p className="note" style={{ marginTop: 20 }}>{useCases.note}</p>
        <Next {...useCases.next} />
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section id="industries">
      <div className="w">
        <h2>{industries.title}</h2>
        <p className="lead">{industries.lead}</p>
        <div className="grid3" style={{ marginTop: 26 }}>
          {industries.items.map((it) => (
            <div className="card" key={it.title}>
              <Pictogram name={it.pic} />
              <h3>{it.title}</h3>
              <p className="mut">{it.text}</p>
            </div>
          ))}
        </div>
        <Next {...industries.next} />
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="alt" id="about">
      <div className="w grid2">
        <div>
          <h2>{about.title}</h2>
          {about.paragraphs.map((p) => <p className="mut" key={p}>{p}</p>)}
        </div>
        <div>
          <h3>{about.faqTitle}</h3>
          {about.faq.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.botcheck) return
    if (!WEB3FORMS_KEY) {
      console.error('VITE_WEB3FORMS_KEY is not set')
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New ekion.in enquiry from ${data.name} (${data.company})`,
          from_name: 'ekion.in website',
          replyto: data.email,
          ...data,
        }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.message)
      form.reset()
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <input name="name" required placeholder="Name" aria-label="Name" autoComplete="name" />
      <input name="company" required placeholder="Company" aria-label="Company" autoComplete="organization" />
      <input name="email" type="email" required placeholder="Email" aria-label="Email" autoComplete="email" />
      <textarea name="project" required rows="3" placeholder="About your project" aria-label="Project" />
      <input type="checkbox" name="botcheck" className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <button className="btn" disabled={status === 'sending' || status === 'sent'}>
        {status === 'sending' ? contact.sending : status === 'sent' ? contact.thanks : contact.button}
      </button>
      {status === 'error' && <p className="form-error" role="alert">{contact.error}</p>}
    </form>
  )
}

function Contact() {
  return (
    <section className="dark" id="contact">
      <div className="w grid2">
        <div>
          <h2>{contact.title}</h2>
          <p>{contact.text}</p>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="w">{footer.text} <Partner {...footer.partner} /> · © {footer.year}</div>
    </footer>
  )
}

export default function App() {
  useScrollMotion()
  return (
    <>
      <Nav />
      <Hero />
      <Shift />
      <Answer />
      <Tech />
      <Features />
      <UseCases />
      <Industries />
      <About />
      <Contact />
      <Footer />
    </>
  )
}
