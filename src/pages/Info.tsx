import { Link } from 'react-router-dom';
import { PhoneIcon, ShieldIcon } from '../components/Icons';
import { EMERGENCY, HELPLINES, NOT_EMERGENCY_TEXT, type Helpline } from '../data/helplines';
import { SITE } from '../data/site';

function LineCard({ h }: { h: Helpline }) {
  return (
    <a href={`tel:${h.tel}`} className="list-item">
      <span style={{ color: 'var(--green)', display: 'flex' }}><PhoneIcon size={22} /></span>
      <span className="grow">
        <span className="title">{h.name}</span>
        <span className="sub">{h.what} · {h.hours}{h.free ? ' · free' : ''}</span>
      </span>
      <strong style={{ fontSize: 17, whiteSpace: 'nowrap' }}>{h.number}</strong>
    </a>
  );
}

export function Help() {
  return (
    <div className="narrow stack" style={{ gap: 22 }}>
      <h1 className="h1">Get help now</h1>
      <div className="alert"><strong>{NOT_EMERGENCY_TEXT}</strong></div>

      <section className="stack-sm" aria-labelledby="danger">
        <h2 id="danger" className="eyebrow">If you are in danger right now</h2>
        <div className="list">{EMERGENCY.map((h) => <LineCard key={h.id} h={h} />)}</div>
      </section>

      <section className="stack-sm" aria-labelledby="talk">
        <h2 id="talk" className="eyebrow">To talk to someone</h2>
        <div className="list">{HELPLINES.map((h) => <LineCard key={h.id} h={h} />)}</div>
      </section>

      <section className="card pad stack-sm">
        <h2 className="h2">If someone is hurting you</h2>
        <p>It is never your fault. Tell a grown-up you trust: a parent, teacher, aunt, uncle, gogo or neighbour. If the first person doesn't listen, tell another one. You can also call Childline on 116 for free, any time.</p>
      </section>
    </div>
  );
}

export function OurContent() {
  const c = SITE.clinicalLead;
  return (
    <div className="narrow stack" style={{ gap: 20 }}>
      <span style={{ color: 'var(--green)' }}><ShieldIcon size={36} /></span>
      <h1 className="h1">Every video is checked and approved by a registered psychologist</h1>
      <p className="lead">
        Before anything goes on {SITE.name}, {c.name}, a {c.title.toLowerCase()} ({c.council} registration {c.registration}), checks every video, activity and reflection sheet to make sure it is safe, accurate and right for your age.
      </p>
      <div className="card pad stack-sm">
        <h2 className="h2">What this app is, and isn't</h2>
        <p>{SITE.name} gives wellbeing support: short lessons about feelings, with activities to do afterwards. It is not therapy, does not diagnose anything and does not replace a counsellor, psychologist or doctor.</p>
        <p>{NOT_EMERGENCY_TEXT} <Link to="/help">See all helplines</Link>.</p>
      </div>
    </div>
  );
}

export function Privacy() {
  const io = SITE.informationOfficer;
  return (
    <article className="narrow stack" style={{ gap: 18 }}>
      <div className="alert no-print"><strong>Draft for legal review.</strong> Items in [brackets] must be filled in, and the whole policy checked by a South African attorney, before launch.</div>
      <span className="eyebrow">Last updated {SITE.privacyPolicyUpdated}</span>
      <h1 className="h1">Privacy policy for parents and guardians</h1>
      <p className="lead">We built {SITE.name} to collect as little as possible about your child. This page explains, in plain language, what we keep and why, as the Protection of Personal Information Act (POPIA) requires.</p>

      <h2 className="h2">Who we are</h2>
      <p>{SITE.name} is run by {SITE.organisation} (registration {SITE.registrationNumber}). Contact: {SITE.contactEmail}.</p>

      <h2 className="h2">Our Information Officer</h2>
      <p>{io.name}, {io.email}. Our Information Officer is registered with the Information Regulator (South Africa), registration {io.regulatorRegistration}.</p>

      <h2 className="h2">What we collect</h2>
      <ul>
        <li><strong>A username</strong> your child makes up. We ask them not to use their real name.</li>
        <li><strong>Their age</strong>, so we can show the right videos.</li>
        <li><strong>A record that they confirmed</strong> their parent or guardian knows they use the app (for under-18s), and when.</li>
        <li><strong>Which videos they have finished.</strong></li>
        <li><strong>Your email address</strong>, only if you subscribe, for receipts, cancelling and important account messages.</li>
      </ul>

      <h2 className="h2">What we never collect</h2>
      <p>Real names, school names, addresses, location, photos, voice recordings or messages. Children cannot type messages to us or to anyone else in the app. Answers to reflection questions are done on paper or in their heads, not in the app.</p>

      <h2 className="h2">Children's information and your consent</h2>
      <p>Under POPIA, a child's personal information may only be processed with the consent of a parent or guardian. Children under 18 must confirm that their parent or guardian knows they use {SITE.name}. When you subscribe, you confirm that you are the child's parent or guardian and consent to their use of the app.</p>

      <h2 className="h2">Why we use it</h2>
      <p>Only to run the app: to log your child in, remember their progress, show videos for their age and manage a subscription. We do not sell information, show adverts or send marketing.</p>

      <h2 className="h2">Where it is stored and for how long</h2>
      <p>[Name of hosting provider and country, e.g. Supabase, region]. We keep an account while it is in use and delete it [12] months after the last log-in, or straight away when you or your child delete it in Settings.</p>

      <h2 className="h2">Your rights</h2>
      <p>You can ask to see, correct or delete your child's information at any time by emailing {io.email}. Your child can also delete their account themselves in Settings. If you are unhappy with how we handle information, you can complain to the Information Regulator: inforegulator.org.za.</p>

      <h2 className="h2">Safety</h2>
      <p>{SITE.name} is not an emergency service and cannot respond to a child in danger. Every page shows South African helplines. If you are worried about a child's safety, call Childline on 116 or the police on 10111.</p>
    </article>
  );
}

export function NotFound() {
  return (
    <div className="narrow stack">
      <h1 className="h1">We couldn't find that page</h1>
      <Link to="/" className="btn btn-primary">Go home</Link>
    </div>
  );
}
