import { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { company } from '../data/site.js';
import { PageHero } from '../components/ui.jsx';

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  // No backend yet: opens the visitor's mail app. Swap for an API call / EmailJS / PHP mailer when ready.
  const submit = (e) => {
    e.preventDefault();
    const body = `${f.message}\n\n— ${f.name}\n${f.email}\n${f.phone}`;
    window.location.href = `mailto:${company.emails[0]}?subject=${encodeURIComponent(
      f.subject || 'Website enquiry'
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your project"
        text="Reach our Nashik office for tenders, partnerships and project enquiries."
        image="deola-admin"
      />
      <section className="section">
        <div className="container contact">
          <div className="contact__cards">
            <div className="ccard">
              <MapPin />
              <div>
                <h4>Office</h4>
                {company.address.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </div>
            <div className="ccard">
              <Phone />
              <div>
                <h4>Phone</h4>
                {company.phones.map((p) => (
                  <p key={p}>
                    <a href={`tel:${p.replace(/-/g, '')}`}>{p}</a>
                  </p>
                ))}
              </div>
            </div>
            <div className="ccard">
              <Mail />
              <div>
                <h4>Email</h4>
                {company.emails.map((m) => (
                  <p key={m}>
                    <a href={`mailto:${m}`}>{m}</a>
                  </p>
                ))}
              </div>
            </div>
          </div>

          <form className="form form--card" onSubmit={submit}>
            <h3>Send an enquiry</h3>
            <div className="form__row">
              <label>
                Name
                <input required value={f.name} onChange={set('name')} />
              </label>
              <label>
                Phone
                <input type="tel" value={f.phone} onChange={set('phone')} />
              </label>
            </div>
            <label>
              Email
              <input required type="email" value={f.email} onChange={set('email')} />
            </label>
            <label>
              Subject
              <input value={f.subject} onChange={set('subject')} />
            </label>
            <label>
              Message
              <textarea required rows="5" value={f.message} onChange={set('message')} />
            </label>
            <button className="btn btn--accent btn--lg" type="submit">
              Send message <Send size={16} />
            </button>
          </form>
        </div>
      </section>
      <div className="map">
        <iframe title="Spectrum Infrastructure location" src={company.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </>
  );
}
