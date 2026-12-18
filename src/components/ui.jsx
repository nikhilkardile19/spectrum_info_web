import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, IndianRupee, Ruler } from 'lucide-react';
import { projectImg, catLabel, formatCost } from '../data/projects.js';

/* Small triangle taken from the logo mark, used as a section marker */
export const Tri = ({ className = '' }) => (
  <svg className={`tri ${className}`} viewBox="0 0 12 10" aria-hidden="true">
    <path d="M6 0 12 10H0Z" />
  </svg>
);

export function Eyebrow({ children, light }) {
  return (
    <span className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>
      <Tri /> {children}
    </span>
  );
}

export function SectionHead({ eyebrow, title, text, light, align = 'left', action }) {
  return (
    <div className={`section-head section-head--${align}`}>
      <div>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <h2>{title}</h2>
        {text && <p className="lead">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="page-hero">
      {image && <img className="page-hero__bg" src={projectImg(image)} alt="" />}
      <div className="container page-hero__inner">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}

/* Fades children in when they scroll into view */
export function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return setShown(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${shown ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function ProjectCard({ p, delay }) {
  return (
    <Reveal delay={delay}>
      <Link to={`/projects/${p.slug}`} className="pcard">
        <div className="pcard__media">
          <img src={projectImg(p.images[0])} alt={p.title} loading="lazy" />
          <span className="tag">{catLabel(p.category)}</span>
        </div>
        <div className="pcard__body">
          <h3>{p.title}</h3>
          <p className="pcard__loc">
            <MapPin size={14} /> {p.location}
          </p>
          <div className="pcard__meta">
            <span>
              <IndianRupee size={14} /> {formatCost(p).replace('₹', '')}
            </span>
            {p.area && (
              <span>
                <Ruler size={14} /> {p.area}
              </span>
            )}
            <ArrowRight className="pcard__arrow" size={18} />
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function CTA() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div>
          <h2>Planning a public or institutional project?</h2>
          <p>Talk to our team about tenders, design-build and turnkey execution.</p>
        </div>
        <Link to="/contact" className="btn btn--accent btn--lg">
          Get in touch <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
