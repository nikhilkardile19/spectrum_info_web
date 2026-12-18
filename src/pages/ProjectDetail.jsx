import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, IndianRupee, Ruler, Layers } from 'lucide-react';
import { projects, projectImg, catLabel, formatCost } from '../data/projects.js';
import { Eyebrow, ProjectCard, CTA } from '../components/ui.jsx';
import NotFound from './NotFound.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  const [shot, setShot] = useState(0);
  if (!p) return <NotFound />;

  const related = projects.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <section className="detail-hero">
        <img src={projectImg(p.images[shot] || p.images[0])} alt={p.title} />
        <div className="detail-hero__shade" />
        <div className="container detail-hero__inner">
          <Link to="/projects" className="back">
            <ArrowLeft size={16} /> All projects
          </Link>
          <Eyebrow light>{catLabel(p.category)}</Eyebrow>
          <h1>{p.title}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container detail">
          <div>
            <h2 className="detail__h">Project overview</h2>
            <p className="lead">{p.summary}</p>
            {p.images.length > 1 && (
              <div className="thumbs">
                {p.images.map((im, k) => (
                  <button key={im} className={k === shot ? 'is-active' : ''} onClick={() => setShot(k)}>
                    <img src={projectImg(im)} alt={`${p.title} view ${k + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>
          <aside className="facts">
            <div>
              <MapPin size={18} />
              <span>Location</span>
              <strong>{p.location}</strong>
            </div>
            <div>
              <IndianRupee size={18} />
              <span>Project cost</span>
              <strong>{formatCost(p)}</strong>
            </div>
            {p.area && (
              <div>
                <Ruler size={18} />
                <span>Built-up area</span>
                <strong>{p.area}</strong>
              </div>
            )}
            <div>
              <Layers size={18} />
              <span>Sector</span>
              <strong>{catLabel(p.category)}</strong>
            </div>
            <Link to="/contact" className="btn btn--accent">
              Discuss a similar project
            </Link>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--tint">
          <div className="container">
            <h2 className="detail__h">More {catLabel(p.category).toLowerCase()} projects</h2>
            <div className="grid-3">
              {related.map((r) => (
                <ProjectCard key={r.slug} p={r} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CTA />
    </>
  );
}
