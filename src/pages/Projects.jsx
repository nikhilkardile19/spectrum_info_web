import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, CheckCircle2 } from 'lucide-react';
import { projects, categories, ongoing, otherWorks, projectImg } from '../data/projects.js';
import { PageHero, SectionHead, ProjectCard, Reveal, CTA } from '../components/ui.jsx';

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const active = params.get('category') || 'all';
  const list = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active]
  );

  const setCat = (id) => {
    if (id === 'all') setParams({});
    else setParams({ category: id });
  };

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Projects"
        text="A selection of completed works for government departments, corporations and institutions."
        image="kalina-central-library"
      />

      <section className="section">
        <div className="container">
          <div className="filters" role="tablist" aria-label="Filter projects by sector">
            <button className={active === 'all' ? 'is-active' : ''} onClick={() => setCat('all')}>
              All <small>{projects.length}</small>
            </button>
            {categories.map((c) => {
              const n = projects.filter((p) => p.category === c.id).length;
              return (
                <button key={c.id} className={active === c.id ? 'is-active' : ''} onClick={() => setCat(c.id)}>
                  {c.label} <small>{n}</small>
                </button>
              );
            })}
          </div>

          <div className="grid-3">
            {list.map((p, k) => (
              <ProjectCard key={p.slug} p={p} delay={(k % 3) * 70} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" id="ongoing">
        <div className="container">
          <SectionHead eyebrow="In progress" title="Ongoing & upcoming projects" />
          <div className="ongoing">
            <Reveal className="ongoing__feature">
              <div className="ongoing__gallery">
                {ongoing[0].images.map((im) => (
                  <img key={im} src={projectImg(im)} alt={ongoing[0].title} />
                ))}
              </div>
              <div className="ongoing__body">
                <span className="tag tag--live">
                  <Clock size={13} /> {ongoing[0].status}
                </span>
                <h3>{ongoing[0].title}</h3>
                <p>{ongoing[0].location}</p>
              </div>
            </Reveal>
            <div className="ongoing__list">
              {ongoing.slice(1).map((o) => (
                <Reveal key={o.title} className="ongoing__item">
                  <span className={`tag ${o.status === 'Ongoing' ? 'tag--live' : ''}`}>{o.status}</span>
                  <h4>{o.title}</h4>
                  <p>{o.location}</p>
                </Reveal>
              ))}
              <Reveal className="ongoing__item ongoing__item--plain">
                <h4>Other completed works</h4>
                <ul className="mini-list">
                  {otherWorks.map((w) => (
                    <li key={w}>
                      <CheckCircle2 size={15} /> {w}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
