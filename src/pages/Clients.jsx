import { clients } from '../data/site.js';
import { PageHero, SectionHead, Reveal, CTA } from '../components/ui.jsx';

const quotes = [
  { n: '10+', l: 'Government & institutional clients' },
  { n: '22', l: 'Showcased completed projects' },
  { n: '5', l: 'States served' },
];

export default function Clients() {
  return (
    <>
      <PageHero
        eyebrow="Our clients"
        title="Trusted by public bodies and institutions"
        text="We work with state departments, development corporations, universities and private institutions."
        image="mtdc-resort-mithbav"
      />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Major clients" title="Who we work with" />
          <div className="clients">
            {clients.map((c, k) => (
              <Reveal key={c.name} delay={(k % 3) * 60} className="client">
                <span className="client__mark">{c.short}</span>
                <strong>{c.name}</strong>
                <small>{c.city}</small>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="stats stats--light">
        <div className="container stats__grid stats__grid--3">
          {quotes.map((s) => (
            <div key={s.l} className="stat">
              <strong>{s.n}</strong>
              <span>{s.l}</span>
            </div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
