import { Award, Users, Target, Lightbulb } from 'lucide-react';
import { intro, partners, personnel, turnover, registrations, machinery, yearsActive } from '../data/site.js';
import { projectImg } from '../data/projects.js';
import { PageHero, SectionHead, Reveal, CTA, Eyebrow } from '../components/ui.jsx';

const values = [
  { icon: Award, t: 'Quality', d: 'Specifications followed to the letter and checked at every stage.' },
  { icon: Target, t: 'Delivery', d: 'Planning, plant and people sized to hand over on schedule.' },
  { icon: Lightbulb, t: 'Innovation', d: 'Mivan shuttering, SCADA batching and modern site practice.' },
  { icon: Users, t: 'Integrity', d: 'Transparent dealings with departments, consultants and vendors.' },
];

export default function About() {
  const max = Math.max(...turnover.map((t) => t.value));
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={`${yearsActive}+ years of building for India`}
        text="Founded in 2002 by three partners, Spectrum Infrastructure has grown into a full-service construction company for government and institutional clients."
        image="palghar-admin"
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <Eyebrow>Our story</Eyebrow>
            <h2>Welcome to Spectrum Infrastructure</h2>
            {intro.map((t) => (
              <p key={t.slice(0, 20)}>{t}</p>
            ))}
            <p>At Spectrum Infrastructure, we are committed to building a better future for India through excellence and sustainable development.</p>
          </Reveal>
          <Reveal className="split__media" delay={100}>
            <img src={projectImg('malegaon-hospital')} alt="General Hospital, Malegaon" />
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHead eyebrow="What drives us" title="Our values" />
          <div className="grid-4">
            {values.map((v, k) => (
              <Reveal key={v.t} delay={k * 70} className="value">
                <v.icon size={26} strokeWidth={1.7} />
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Leadership" title="Key personnel" text="The directors lead every project personally, from tender to handover." />
          <div className="grid-3">
            {personnel.map((p, k) => (
              <Reveal key={p.name} delay={k * 80} className="person">
                <div className="person__avatar">
                  {p.name
                    .split(' ')
                    .filter((_, i, a) => i === 0 || i === a.length - 1)
                    .map((s) => s[0])
                    .join('')}
                </div>
                <div>
                  <h3>{p.name}</h3>
                  <span>{p.role}</span>
                </div>
                <strong className="person__exp">
                  {p.exp}
                  <small>yrs</small>
                </strong>
              </Reveal>
            ))}
          </div>

          <h3 className="sub-title">Partners</h3>
          <div className="partners">
            {partners.map((p) => (
              <div key={p.name} className="partner">
                <strong>{p.name}</strong>
                <span>{p.qual}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container split split--top">
          <div>
            <SectionHead
              light
              eyebrow="Financial strength"
              title="Annual turnover"
              text="Steady turnover across five years, in ₹ crore. A stable balance sheet supports large public tenders."
            />
            <ul className="reg-list">
              {registrations.slice(0, 4).map((r) => (
                <li key={r.detail}>
                  <strong>{r.title}</strong> — {r.detail}
                </li>
              ))}
            </ul>
          </div>
          <div className="bars" role="img" aria-label="Annual turnover chart">
            {turnover.map((t) => (
              <div key={t.year} className="bars__col">
                <div className="bars__track">
                  <span className="bars__val">{t.value.toFixed(2)}</span>
                  <div className="bars__bar" style={{ height: `${(t.value / max) * 86}%` }} />
                </div>
                <span className="bars__year">{t.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Capability"
            title="Plant & machinery"
            text="An owned fleet means fewer dependencies and better control of quality and schedule on site."
          />
          <div className="machines">
            {machinery.map((m) => (
              <div key={m.name} className="machine">
                <strong>{m.qty}</strong>
                <div>
                  <span>{m.name}</span>
                  {m.make !== '—' && <small>{m.make}</small>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
