import { Link } from 'react-router-dom';
import AppContentLayout from './AppContentLayout';
import { organizationContact } from '../data/organizationContact';

export function PolicyContact({ addressLabel = 'Address', phoneLabel = 'Helpline' }) {
  const { name, address, email, phoneDisplay, phoneTel, website, websiteLabel } = organizationContact;
  return (
    <dl className="app-identity">
      <div>
        <dt>Organization</dt>
        <dd>{name}</dd>
      </div>
      <div>
        <dt>{addressLabel}</dt>
        <dd>{address}</dd>
      </div>
      <div>
        <dt>Official email</dt>
        <dd><a href={`mailto:${email}`}>{email}</a></dd>
      </div>
      <div>
        <dt>{phoneLabel}</dt>
        <dd><a href={`tel:${phoneTel}`}>{phoneDisplay}</a></dd>
      </div>
      <div>
        <dt>Website</dt>
        <dd><a href={website}>{websiteLabel}</a></dd>
      </div>
    </dl>
  );
}

export default function PolicyDocument({ title, intro, sections, related, children }) {
  return (
    <AppContentLayout title={title} eyebrow="WHO WE ARE · ORGANIZATION & POLICIES" intro={intro}>
      <div className="app-document-meta">
        <span>Cyber Awareness Welfare Society (CAWS)</span>
        <span>Cyber Help Desk</span>
        <button type="button" onClick={() => window.print()}>Print this document</button>
      </div>
      <div className="app-document-layout">
        <aside className="app-toc">
          <h2>On this page</h2>
          {sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}
          <Link to="/about">← All Who We Are information</Link>
        </aside>
        <article className="app-document">{children}</article>
      </div>
      <nav className="app-related" aria-label="Related policies">
        {related.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}
      </nav>
    </AppContentLayout>
  );
}
