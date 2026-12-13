import { useState, type FormEvent } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { BackIcon, CheckIcon, ChevronIcon, LockIcon } from '../components/Icons';
import { ReviewedBadge, SafetyNotice } from '../components/Notices';
import { SITE } from '../data/site';
import { TOPICS } from '../data/topics';
import { backend } from '../lib/backend';
import { hasActiveSubscription } from '../lib/types';
import { useUser } from '../state/user';

export function SupportList() {
  const { user } = useUser();
  const unlocked = hasActiveSubscription(user);

  return (
    <div className="narrow stack" style={{ gap: 20 }}>
      <div className="stack-sm">
        <h1 className="h1">{SITE.supportName}</h1>
        <p className="lead">{SITE.supportLine} Each topic has its own videos and activities.</p>
      </div>
      <SafetyNotice />
      <div className="list">
        {TOPICS.map((t) => (
          <Link key={t.id} to={`/support/${t.id}`} className="list-item">
            <span className="grow">
              <span className="title">{t.title}</span>
              <span className="sub">{t.label} · {t.videos.length} videos</span>
            </span>
            {unlocked ? <ChevronIcon /> : <span aria-label="Locked" role="img" style={{ color: 'var(--muted)', display: 'flex' }}><LockIcon /></span>}
          </Link>
        ))}
      </div>
      {!unlocked && (
        <div className="green-panel" style={{ flexWrap: 'wrap' }}>
          <span className="stack-sm" style={{ gap: 2 }}>
            <strong>Unlock all topics</strong>
            <span className="sub">R{SITE.priceRand} a month. Ask a parent, caregiver or teacher.</span>
          </span>
          <Link to="/subscribe" className="btn" style={{ minHeight: 44 }}>For grown-ups</Link>
        </div>
      )}
      <ReviewedBadge />
    </div>
  );
}

export function TopicPage() {
  const { topicId } = useParams();
  const { user } = useUser();
  const topic = TOPICS.find((t) => t.id === topicId);
  if (!topic) return <Navigate to="/support" replace />;
  const unlocked = hasActiveSubscription(user);

  return (
    <div className="narrow stack" style={{ gap: 20 }}>
      <Link to="/support" className="row small" style={{ gap: 4 }}><BackIcon size={18} /> {SITE.supportName}</Link>
      <div className="stack-sm">
        <span className="eyebrow">{topic.label}</span>
        <h1 className="h1">{topic.title}</h1>
        <p className="lead">{topic.description}</p>
      </div>
      <SafetyNotice sensitive={topic.sensitive} />
      <ol className="list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {topic.videos.map((v, i) => (
          <li key={v} className="list-item" style={{ cursor: 'default' }}>
            <span className="grow">
              <span className="title">{i + 1}. {v}</span>
              <span className="sub">{unlocked ? 'Video coming soon' : 'Locked'}</span>
            </span>
            {!unlocked && <span style={{ color: 'var(--muted)', display: 'flex' }}><LockIcon /></span>}
          </li>
        ))}
      </ol>
      {!unlocked && <Link to="/subscribe" className="btn btn-primary btn-block">Unlock with a grown-up</Link>}
    </div>
  );
}

export function Subscribe() {
  const { user, requestSubscription } = useUser();
  const [email, setEmail] = useState('');
  const [isGuardian, setIsGuardian] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  if (!user) return null;
  const sub = user.subscription;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    if (!isGuardian || !agreePrivacy) return setError('Please tick both boxes to continue.');
    setBusy(true);
    const problem = await requestSubscription(email.trim());
    setBusy(false);
    setError(problem);
  }

  const benefits = [
    `All ${TOPICS.length} topics in ${SITE.supportName}, from sadness and worry to grief and bullying`,
    'Printable worksheets for every video',
    'A guide for you on talking about each topic',
  ];

  return (
    <div className="narrow stack" style={{ gap: 22 }}>
      <span className="eyebrow">For parents, caregivers and teachers</span>
      <h1 className="h1">Counselling support for your child, at home or in class</h1>

      <div className="card pad stack">
        <div className="row" style={{ alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 40, fontWeight: 800, lineHeight: 1 }}>R{SITE.priceRand}</span>
          <span className="small">per month · cancel any time</span>
        </div>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {benefits.map((b) => (
            <li key={b} className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start', color: 'var(--ink-2)' }}>
              <span style={{ color: 'var(--green)', display: 'flex', marginTop: 2 }}><CheckIcon /></span>{b}
            </li>
          ))}
        </ul>
      </div>

      {sub?.status === 'active' ? (
        <div className="tint"><strong>{SITE.supportName} is unlocked.</strong> Receipts and account messages go to {sub.parentEmail}.</div>
      ) : sub?.status === 'pending' ? (
        <div className="tint"><strong>Thank you. Your request is saved.</strong> Online payment is not switched on yet. We will email {sub.parentEmail} when it is.</div>
      ) : (
        <form className="stack" onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="parent-email">Parent or guardian email</label>
            <input id="parent-email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-describedby="email-hint" />
            <span id="email-hint" className="hint">Used only for receipts, cancelling and important account messages. Never for marketing.</span>
          </div>
          <label className="check">
            <input type="checkbox" checked={isGuardian} onChange={(e) => setIsGuardian(e.target.checked)} />
            <span>I am this child's parent or legal guardian (or a teacher with the parent's permission), and I agree to them using {SITE.name}.</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={agreePrivacy} onChange={(e) => setAgreePrivacy(e.target.checked)} />
            <span>I have read the <Link to="/privacy">privacy policy for parents</Link>.</span>
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary btn-block" disabled={busy}>{busy ? 'Saving…' : `Start for R${SITE.priceRand} a month`}</button>
          {backend.kind === 'local' && <p className="small">Test mode: no payment is taken and the topics unlock straight away.</p>}
        </form>
      )}

      <div className="row small" style={{ justifyContent: 'space-between' }}>
        <span><strong style={{ color: 'var(--ink)' }}>School or NGO?</strong> One licence for every learner.</span>
        <a href={`mailto:${SITE.contactEmail}`}>Contact us</a>
      </div>
      <p className="small">The two free courses stay free, always.</p>
    </div>
  );
}
