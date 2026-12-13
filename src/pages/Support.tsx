import { useState, type FormEvent } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { BackIcon, CheckIcon, ChevronIcon, LockIcon } from '../components/Icons';
import { ReviewedBadge, SafetyNotice } from '../components/Notices';
import { SITE } from '../data/site';
import { TOPICS } from '../data/topics';
import { useT } from '../i18n';
import { backend } from '../lib/backend';
import { hasActiveSubscription } from '../lib/types';
import { useUser } from '../state/user';

export function SupportList() {
  const { user } = useUser();
  const { t, lang } = useT();
  const unlocked = hasActiveSubscription(user);

  return (
    <div className="narrow stack" style={{ gap: 20 }}>
      <div className="stack-sm">
        <h1 className="h1">{t('nav.support')}</h1>
        <p className="lead">{t('home.supportLine')} {t('support.eachTopic')}</p>
        {lang !== 'en' && <p className="small">{t('content.englishOnly')}</p>}
      </div>
      <SafetyNotice />
      <div className="list">
        {TOPICS.map((topic) => (
          <Link key={topic.id} to={`/support/${topic.id}`} className="list-item">
            <span className="grow">
              <span className="title">{topic.title}</span>
              <span className="sub">{topic.label} · {t('support.videos', { n: topic.videos.length })}</span>
            </span>
            {unlocked ? <ChevronIcon /> : <span aria-label={t('support.locked')} role="img" style={{ color: 'var(--muted)', display: 'flex' }}><LockIcon /></span>}
          </Link>
        ))}
      </div>
      {!unlocked && (
        <div className="green-panel" style={{ flexWrap: 'wrap' }}>
          <span className="stack-sm" style={{ gap: 2 }}>
            <strong>{t('support.unlockAll')}</strong>
            <span className="sub">{t('support.askGrownUp', { price: SITE.priceRand })}</span>
          </span>
          <Link to="/subscribe" className="btn" style={{ minHeight: 44 }}>{t('support.forGrownUps')}</Link>
        </div>
      )}
      <ReviewedBadge />
    </div>
  );
}

export function TopicPage() {
  const { topicId } = useParams();
  const { user } = useUser();
  const { t } = useT();
  const topic = TOPICS.find((t) => t.id === topicId);
  if (!topic) return <Navigate to="/support" replace />;
  const unlocked = hasActiveSubscription(user);

  return (
    <div className="narrow stack" style={{ gap: 20 }}>
      <Link to="/support" className="row small" style={{ gap: 4 }}><BackIcon size={18} /> {t('nav.support')}</Link>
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
              <span className="sub">{t(unlocked ? 'lesson.soon' : 'support.locked')}</span>
            </span>
            {!unlocked && <span style={{ color: 'var(--muted)', display: 'flex' }}><LockIcon /></span>}
          </li>
        ))}
      </ol>
      {!unlocked && <Link to="/subscribe" className="btn btn-primary btn-block">{t('support.unlockWith')}</Link>}
    </div>
  );
}

export function Subscribe() {
  const { user, requestSubscription } = useUser();
  const { t, tx } = useT();
  const [email, setEmail] = useState('');
  const [isGuardian, setIsGuardian] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  if (!user) return null;
  const sub = user.subscription;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setError('err.email');
    if (!isGuardian || !agreePrivacy) return setError('err.tickBoth');
    setBusy(true);
    const problem = await requestSubscription(email.trim());
    setBusy(false);
    setError(problem);
  }

  const benefits = [
    t('sub.b1', { n: TOPICS.length, support: t('nav.support') }),
    t('sub.b2'),
    t('sub.b3'),
  ];

  return (
    <div className="narrow stack" style={{ gap: 22 }}>
      <span className="eyebrow">{t('sub.eyebrow')}</span>
      <h1 className="h1">{t('sub.title')}</h1>

      <div className="card pad stack">
        <div className="row" style={{ alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 40, fontWeight: 800, lineHeight: 1 }}>R{SITE.priceRand}</span>
          <span className="small">{t('sub.perMonth')}</span>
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
        <div className="tint"><strong>{t('sub.active', { support: t('nav.support') })}</strong> {t('sub.activeEmail', { email: sub.parentEmail })}</div>
      ) : sub?.status === 'pending' ? (
        <div className="tint"><strong>{t('sub.pending')}</strong> {t('sub.pendingEmail', { email: sub.parentEmail })}</div>
      ) : (
        <form className="stack" onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="parent-email">{t('sub.email')}</label>
            <input id="parent-email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-describedby="email-hint" />
            <span id="email-hint" className="hint">{t('sub.emailHint')}</span>
          </div>
          <label className="check">
            <input type="checkbox" checked={isGuardian} onChange={(e) => setIsGuardian(e.target.checked)} />
            <span>{t('sub.guardian')}</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={agreePrivacy} onChange={(e) => setAgreePrivacy(e.target.checked)} />
            <span>{tx('sub.readPrivacy', { link: <Link to="/privacy">{t('sub.privacyLink')}</Link> })}</span>
          </label>
          {error && <p className="error" role="alert">{t(error)}</p>}
          <button type="submit" className="btn btn-primary btn-block" disabled={busy}>{busy ? t('sub.busy') : t('sub.submit', { price: SITE.priceRand })}</button>
          {backend.kind === 'local' && <p className="small">{t('testMode.pay')}</p>}
        </form>
      )}

      <div className="row small" style={{ justifyContent: 'space-between' }}>
        <span><strong style={{ color: 'var(--ink)' }}>{t('sub.school')}</strong> {t('sub.schoolLine')}</span>
        <a href={`mailto:${SITE.contactEmail}`}>{t('sub.contact')}</a>
      </div>
      <p className="small">{t('sub.freeStays')}</p>
    </div>
  );
}
