import { useState } from 'react'
import { nav, hero, tariff, approach, services, steps, segments, proof, faq, contact, footer } from './data.js'
import { TodChart, SizingCurve, LoadShape } from './charts.jsx'

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="logo">ekion</a>
        <nav className="nav">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-primary">Talk to an engineer</a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero dark">
      <div className="container">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="hero-body">{hero.body}</p>
        <p className="hero-body">{hero.note}</p>
        <div className="hero-ctas">
          <a href={hero.primary.href} className="btn btn-primary">{hero.primary.label}</a>
          <a href={hero.secondary.href} className="btn btn-outline">{hero.secondary.label}</a>
        </div>
        <div className="hero-stats">
          {hero.stats.map((s) => (
            <div key={s.unit}>
              <p className="stat-value">{s.value}<span> {s.unit}</span></p>
              <p className="stat-text">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectionHead({ title, body }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {body && <p className="lead">{body}</p>}
    </div>
  )
}

function Tariff() {
  const { stat, bill } = tariff
  return (
    <section className="section">
      <div className="container">
        <SectionHead title={tariff.title} body={tariff.body} />
        <div className="legend">
          <span><i className="key dashed" />Your demand today</span>
          <span><i className="key solid" />Optimised</span>
          <span><i className="key dot" />Peak shaved</span>
        </div>
        <TodChart />
        <p className="caption">{tariff.caption}</p>
        <div className="tariff-grid">
          <div className="tod-stat">
            <p className="label">{stat.label}</p>
            <p className="big-mono">{stat.value}</p>
            <p>{stat.text}</p>
            <p className="source">{stat.source}</p>
          </div>
          <div className="card bill">
            <p className="label">{bill.title}</p>
            {bill.rows.map((r) => (
              <div key={r.label} className={`bill-row${r.timing ? ' timing' : ''}`}>
                <span>{r.label}</span>
                <div className="bar"><i style={{ width: `${r.pct}%` }} /></div>
              </div>
            ))}
            <p className="bill-legend"><i className="key dot" />{bill.legend}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Approach() {
  const { design, optimise, dashboard } = approach
  return (
    <section className="section ruled">
      <div className="container">
        <SectionHead title={approach.title} body={approach.body} />
        <div className="two-col">
          <div>
            <p className="eyebrow">{design.label}</p>
            <h3>{design.title}</h3>
            <p className="muted-body">{design.body}</p>
            <div className="design-visual">
              <div className="thumb"><img src="images/service-solar.jpg" alt="" loading="lazy" /></div>
              <SizingCurve />
            </div>
          </div>
          <div>
            <p className="eyebrow">{optimise.label}</p>
            <h3>{optimise.title}</h3>
            <p className="muted-body">{optimise.body}</p>
            <div className="dashboard">
              <div className="dash-top">
                <span><i className="live" />TakaOS</span>
                <span className="label">Illustrative</span>
              </div>
              <p className="dash-now">{dashboard.nowKw} <span>kW now</span></p>
              <div className="dash-bar"><i style={{ width: `${(dashboard.nowKw / dashboard.limitKw) * 100}%` }} /></div>
              <p className="dash-caption">Site load against the peak limit</p>
              {dashboard.rows.map((r) => (
                <div key={r.label} className="dash-row">
                  <span>{r.label}</span>
                  <span className="mono">{r.dot && <i className="live sm" />}{r.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section ruled">
      <div className="container">
        <SectionHead title={services.title} body={services.body} />
        <ul className="service-list">
          {services.items.map((s) => (
            <li key={s.title}>
              <a href="#contact" className="service-row">
                <img src={s.img} alt={s.title} loading="lazy" width="72" height="72" />
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <span className="service-cta">{s.cta} →</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Steps() {
  const last = steps.items.length - 1
  return (
    <section id="how-it-works" className="section ruled">
      <div className="container">
        <SectionHead title={steps.title} body={steps.body} />
        <ol className="steps">
          {steps.items.map((s, i) => (
            <li key={s.title} className={i === last ? 'final' : ''}>
              <div className="step-track"><i /></div>
              <p className="step-num">{String(i + 1).padStart(2, '0')}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Segments() {
  return (
    <section className="section ruled">
      <div className="container">
        <SectionHead title={segments.title} body={segments.body} />
        <div className="three-col">
          {segments.items.map((s) => (
            <div key={s.title}>
              <div className="card shape-card">
                <p className="label">{s.label}</p>
                <LoadShape points={s.shape} />
                <p className="mono-sm">{s.caption}</p>
              </div>
              <h3>{s.title}</h3>
              <p className="muted-body">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section id="proof" className="proof dark">
      <div className="container">
        <SectionHead title={proof.title} body={proof.body} />
        <div className="three-col proof-points">
          {proof.points.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="section">
      <div className="container two-col">
        <h2>{faq.title}</h2>
        <dl className="faq">
          {faq.items.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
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

  if (status === 'sent') {
    return (
      <div className="form-card sent">
        <h3>Thanks, we’ve got it.</h3>
        <p>We’ll come back with what we need and the next step.</p>
      </div>
    )
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <div className="form-grid">
        <label>Name<input name="name" required placeholder="Your name" autoComplete="name" /></label>
        <label>Company<input name="company" required placeholder="Company name" autoComplete="organization" /></label>
        <label>Email<input name="email" type="email" required placeholder="you@company.in" autoComplete="email" /></label>
        <label>Phone<input name="phone" type="tel" required placeholder="+91" autoComplete="tel" /></label>
        <label className="full">Your query
          <textarea name="query" required rows="5" placeholder="Tell us about your site, or what you’d like: sizing study, demo, monitoring pilot…" />
        </label>
        <input type="checkbox" name="botcheck" className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      </div>
      <button className="btn btn-primary btn-block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>
      {status === 'error' && (
        <p className="form-error" role="alert">Something went wrong sending your enquiry. Please try again in a moment.</p>
      )}
      <p className="form-note">{contact.privacy}</p>
    </form>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact dark">
      <div className="container two-col">
        <div>
          <h2>{contact.title}</h2>
          <p className="lead">{contact.body}</p>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer dark">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="logo">ekion</p>
            <p className="footer-tag">{footer.tagline}</p>
            <p>{footer.partner}</p>
          </div>
          <div>
            <p className="label">Services</p>
            {footer.services.map((s) => <a key={s} href="#services">{s}</a>)}
          </div>
          <div>
            <p className="label">Company</p>
            {footer.company.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} ekion</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Tariff />
        <Approach />
        <Services />
        <Steps />
        <Segments />
        <Proof />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
