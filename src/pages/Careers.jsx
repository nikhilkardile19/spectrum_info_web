import { useState } from 'react';
import { HardHat, Calculator, PencilRuler, ClipboardCheck, Send } from 'lucide-react';
import { company } from '../data/site.js';
import { PageHero, SectionHead, Reveal } from '../components/ui.jsx';

// Edit this list to match current openings.
const roles = [
  { icon: HardHat, t: 'Site Engineers', d: 'B.E./Diploma Civil with experience on building works.' },
  { icon: ClipboardCheck, t: 'Project Managers', d: 'Lead government projects from mobilisation to handover.' },
  { icon: Calculator, t: 'Quantity Surveyors & Billing', d: 'Estimation, RA bills and DSR/CSR rate analysis.' },
  { icon: PencilRuler, t: 'Interior & Design', d: 'Furniture and interior detailing for public buildings.' },
];

export default function Careers() {
  const [f, setF] = useState({ name: '', phone: '', role: '', exp: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const body = `Name: ${f.name}\nPhone: ${f.phone}\nRole: ${f.role}\nExperience: ${f.exp} years\n\n(Please attach your CV)`;
    window.location.href = `mailto:${company.emails[0]}?subject=${encodeURIComponent(
      `Job application – ${f.role || 'General'}`
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build your career with Spectrum"
        text="Work on hospitals, administrative complexes, resorts and housing projects that serve thousands of people."
        image="chandrapur-housing"
      />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="We hire for" title="Roles we regularly recruit" />
          <div className="grid-4">
            {roles.map((r, k) => (
              <Reveal key={r.t} delay={k * 70} className="value">
                <r.icon size={26} strokeWidth={1.7} />
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--tint">
        <div className="container form-wrap">
          <div>
            <SectionHead eyebrow="Apply" title="Send us your details" text={`Fill in the form and attach your CV in the email that opens, or write to ${company.emails[0]}.`} />
          </div>
          <form className="form" onSubmit={submit}>
            <label>
              Full name
              <input required value={f.name} onChange={set('name')} />
            </label>
            <label>
              Phone
              <input required type="tel" value={f.phone} onChange={set('phone')} />
            </label>
            <label>
              Position applying for
              <select required value={f.role} onChange={set('role')}>
                <option value="">Select a role</option>
                {roles.map((r) => (
                  <option key={r.t}>{r.t}</option>
                ))}
                <option>Other</option>
              </select>
            </label>
            <label>
              Experience (years)
              <input type="number" min="0" value={f.exp} onChange={set('exp')} />
            </label>
            <button className="btn btn--accent btn--lg" type="submit">
              Apply by email <Send size={16} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
