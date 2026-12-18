import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Hospital,
  Palmtree,
  Home as HomeIcon,
  GraduationCap,
  Landmark,
  Factory,
  Sofa,
  ShieldCheck,
} from 'lucide-react';
import { projects, projectImg, categories, totalValue } from '../data/projects.js';
import { intro, yearsActive, registrations, clients, personnel } from '../data/site.js';
import { Eyebrow, SectionHead, Reveal, ProjectCard, CTA, Tri } from '../components/ui.jsx';

const slides = [
  { img: 'palghar-admin', label: 'Administrative Building, Palghar' },
  { img: 'kalina-central-library', label: 'State Central Library, Kalina' },
  { img: 'mtdc-resort-mithbav', label: 'MTDC Resort, Mithbav' },
  { img: 'dementia-care-neral', label: 'Dementia Care Centre, Neral' },
];

const icons = {
  healthcare: Hospital,
  tourism: Palmtree,
  housing: HomeIcon,
  administrative: Building2,
  education: GraduationCap,
  heritage: Landmark,
  industrial: Factory,
  interior: Sofa,
};

const blurbs = {
  healthcare: 'District hospitals, rural hospitals and specialised care centres.',
  tourism: 'Resorts, adventure parks and visitor destinations for MTDC and Goa Tourism.',
  housing: 'Large-scale EWS, LIG and MIG housing under PMAY for MHADA.',
  administrative: 'Collectorates, taluka offices and government rest houses.',
  education: 'Schools, university buildings and student hostels.',
  heritage: 'Temples, pilgrim facilities and allied development.',
  industrial: 'Utility and administrative buildings for industrial plants.',
  interior: 'Turnkey furniture, interiors and landscape for public buildings.',
};

export default function Home() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const featured = projects.filter((p) => p.featured).slice(0, 6);
  const stats = [
    { n: `${yearsActive}+`, l: 'Years of execution' },
    { n: `₹${totalValue}+ Cr`, l: 'Value of showcased projects' },
    { n: '5', l: 'States of operation' },
    { n: 'Class 1A', l: 'PWD — unlimited' },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        {slides.map((s, idx) => (
          <img
            key={s.img}
            src={projectImg(s.img)}
            alt=""
            className={`hero__bg ${idx === i ? 'is-active' : ''}`}
          />
        ))}
        <div className="hero__shade" />
        <div className="container hero__inner">
          <Eyebrow light>Est. 2002 · Nashik, Maharashtra</Eyebrow>
          <h1>
            Building the public spaces <span>India relies on.</span>
          </h1>
          <p className="hero__lead">
            Government contracting, buildership and construction management — hospitals, administrative complexes,
            tourism, housing and heritage projects delivered across five states.
          </p>
          <div className="hero__actions">
            <Link to="/projects" className="btn btn--accent btn--lg">
              View our projects <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn btn--ghost btn--lg">
              About the company
            </Link>
          </div>
        </div>
        <div className="container hero__foot">
          <div className="hero__dots" role="tablist">
            {slides.map((s, idx) => (
              <button
                key={s.img}
                className={idx === i ? 'is-active' : ''}
                onClick={() => setI(idx)}
                aria-label={`Show ${s.label}`}
              />
            ))}
          </div>
          <span className="hero__caption">
            <Tri /> {slides[i].label}
          </span>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="container stats__grid">
          {stats.map((s, k) => (
            <Reveal key={s.l} delay={k * 80} className="stat">
              <strong>{s.n}</strong>
              <span>{s.l}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* INTRO */}
      <section className="section">
        <div className="container split">
          <Reveal className="split__media">
            <img src={projectImg('shrirampur-admin')} alt="Administrative building at Shrirampur" />
            <div className="split__badge">
              <strong>{personnel[0].exp}</strong>
              <span>years of leadership experience</span>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Eyebrow>Who we are</Eyebrow>
            <h2>A dependable partner for government and institutional construction.</h2>
            {intro.map((t) => (
              <p key={t.slice(0, 20)}>{t}</p>
            ))}
            <ul className="checks">
              <li>Government contracting</li>
              <li>Buildership & real estate</li>
              <li>Construction & management consultancy</li>
              <li>Furniture, interiors & landscape</li>
            </ul>
            <Link to="/about" className="link-arrow">
              More about Spectrum <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SECTORS */}
      <section className="section section--tint">
        <div className="container">
          <SectionHead
            eyebrow="What we build"
            title="Expertise across sectors"
            text="From district hospitals to coastal resorts, our teams handle civil, finishing and interior scopes end-to-end."
          />
          <div className="sectors">
            {categories.map((c, k) => {
              const Icon = icons[c.id];
              const count = projects.filter((p) => p.category === c.id).length;
              return (
                <Reveal key={c.id} delay={(k % 4) * 70}>
                  <Link to={`/projects?category=${c.id}`} className="sector">
                    <Icon size={28} strokeWidth={1.6} />
                    <h3>{c.label}</h3>
                    <p>{blurbs[c.id]}</p>
                    <span className="sector__count">
                      {count} project{count === 1 ? '' : 's'} <ArrowRight size={14} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Featured work"
            title="Landmark projects"
            action={
              <Link to="/projects" className="btn btn--outline">
                All projects <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="grid-3">
            {featured.map((p, k) => (
              <ProjectCard key={p.slug} p={p} delay={(k % 3) * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="section section--navy">
        <div className="container split split--top">
          <div>
            <SectionHead
              light
              eyebrow="Registrations"
              title="Qualified for the largest public tenders"
              text="Our registrations allow us to bid on and execute government works without a value ceiling."
            />
          </div>
          <div className="creds">
            {registrations.map((r, k) => (
              <Reveal key={r.detail} delay={k * 60} className="cred">
                <ShieldCheck size={22} />
                <div>
                  <strong>{r.title}</strong>
                  <span>{r.detail}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Trusted by" title="Clients we've built for" align="center" />
          <div className="marquee" aria-label="Client list">
            <div className="marquee__track">
              {[...clients, ...clients].map((c, k) => (
                <span key={k} className="marquee__item" aria-hidden={k >= clients.length}>
                  <Tri /> {c.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
