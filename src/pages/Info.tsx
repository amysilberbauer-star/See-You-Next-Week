import { Link } from 'react-router-dom';
import { PhoneIcon, ShieldIcon } from '../components/Icons';
import { psychologistName } from '../components/Notices';
import { EMERGENCY, HELPLINES, type Helpline } from '../data/helplines';
import { SITE } from '../data/site';
import { useT } from '../i18n';

function LineCard({ h }: { h: Helpline }) {
  const { t } = useT();
  return (
    <a href={`tel:${h.tel}`} className="list-item">
      <span style={{ color: 'var(--green)', display: 'flex' }}><PhoneIcon size={22} /></span>
      <span className="grow">
        <span className="title">{t(`line.${h.id}.name`)}</span>
        <span className="sub">{t(`line.${h.id}.what`)} · {t('line.hours24')}{h.free ? ` · ${t('line.free')}` : ''}</span>
      </span>
      <strong style={{ fontSize: 17, whiteSpace: 'nowrap' }}>{h.number}</strong>
    </a>
  );
}

export function Help() {
  const { t } = useT();
  return (
    <div className="narrow stack" style={{ gap: 22 }}>
      <h1 className="h1">{t('help.title')}</h1>
      <div className="alert"><strong>{t('notEmergency')}</strong></div>

      <section className="stack-sm" aria-labelledby="danger">
        <h2 id="danger" className="eyebrow">{t('help.danger')}</h2>
        <div className="list">{EMERGENCY.map((h) => <LineCard key={h.id} h={h} />)}</div>
      </section>

      <section className="stack-sm" aria-labelledby="talk">
        <h2 id="talk" className="eyebrow">{t('help.talk')}</h2>
        <div className="list">{HELPLINES.map((h) => <LineCard key={h.id} h={h} />)}</div>
      </section>

      <section className="card pad stack-sm">
        <h2 className="h2">{t('help.hurtTitle')}</h2>
        <p>{t('help.hurtBody')}</p>
      </section>
    </div>
  );
}

export function OurContent() {
  const { t } = useT();
  return (
    <div className="narrow stack" style={{ gap: 20 }}>
      <span style={{ color: 'var(--green)' }}><ShieldIcon size={36} /></span>
      <h1 className="h1">{t('approved')}</h1>
      <p className="lead">{t('content.lead', { person: psychologistName() })}</p>
      <div className="card pad stack-sm">
        <h2 className="h2">{t('content.whatTitle')}</h2>
        <p>{t('content.what')}</p>
        <p>{t('notEmergency')} <Link to="/help">{t('content.seeAll')}</Link>.</p>
      </div>
    </div>
  );
}

export function Privacy() {
  const io = SITE.informationOfficer;
  const { t, lang } = useT();
  return (
    <article className="narrow stack" style={{ gap: 18 }}>
      {lang !== 'en' && <div className="tint no-print">{t('privacy.englishOnly')}</div>}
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

      <h2 className="h2">The feelings tracker</h2>
      <p>Your child can tap how they feel each day under "Feelings tracker". These choices are saved only in the browser on your child's own device. They are never sent to us, so we cannot see them and do not store them. They are kept for up to 60 days, and your child can clear them at any time on that page. They are also cleared from the device when the account is deleted. If your child shares a device, anyone using the same browser and account on that device could see them.</p>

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
  const { t } = useT();
  return (
    <div className="narrow stack">
      <h1 className="h1">{t('notFound.title')}</h1>
      <Link to="/" className="btn btn-primary">{t('notFound.home')}</Link>
    </div>
  );
}
