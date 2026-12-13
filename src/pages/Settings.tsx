import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronIcon } from '../components/Icons';
import { LanguagePicker, useT } from '../i18n';
import { clearFeelings } from '../lib/feelings';
import { ageGroupFor } from '../lib/types';
import { useUser } from '../state/user';

const AGES = Array.from({ length: 13 }, (_, i) => i + 6);

export function Settings() {
  const { user, update, logOut, deleteAccount } = useUser();
  const { t, lang } = useT();
  const navigate = useNavigate();
  const [pendingAge, setPendingAge] = useState<number | null>(null);
  const [guardianAware, setGuardianAware] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (!user) return null;

  const needsConsent = pendingAge !== null && pendingAge < 18 && !user.guardianAwareAt;

  async function saveAge() {
    if (pendingAge === null) return;
    if (needsConsent && !guardianAware) return setError('err.tickFirst');
    await update({ age: pendingAge, guardianAwareAt: needsConsent ? new Date().toISOString() : user!.guardianAwareAt });
    setPendingAge(null);
    setGuardianAware(false);
    setError(null);
  }

  async function remove() {
    const id = user!.id;
    const problem = await deleteAccount();
    if (problem) return setError(problem);
    clearFeelings(id);
    navigate('/welcome', { replace: true });
  }

  return (
    <div className="narrow stack" style={{ gap: 26 }}>
      <h1 className="h1">{t('set.title')}</h1>

      <section className="stack-sm" aria-labelledby="lang-title">
        <h2 id="lang-title" className="eyebrow">{t('set.language')}</h2>
        <p className="small">{t('set.languageHint')}</p>
        <LanguagePicker labelId="lang-title" />
        {lang !== 'en' && <p className="small">{t('set.translationNote')} {t('content.englishOnly')}</p>}
      </section>

      <section className="stack-sm" aria-labelledby="age-title">
        <h2 id="age-title" className="eyebrow">{t('set.age')}</h2>
        <p className="small">{t('set.ageHint')} <strong style={{ color: 'var(--ink)' }}>{t(`age.${ageGroupFor(user.age)}`)}</strong></p>
        <div className="card pad stack">
          <label className="label" htmlFor="age">{t('set.myAge')}</label>
          <select id="age" className="select" value={pendingAge ?? user.age} onChange={(e) => { setPendingAge(Number(e.target.value)); setError(null); }}>
            {AGES.map((a) => <option key={a} value={a}>{a === 18 ? t('set.18') : a}</option>)}
          </select>
          {needsConsent && (
            <label className="check">
              <input type="checkbox" checked={guardianAware} onChange={(e) => setGuardianAware(e.target.checked)} />
              <span>{t('signup.guardian')}</span>
            </label>
          )}
          {pendingAge !== null && pendingAge !== user.age && (
            <button type="button" className="btn btn-primary" onClick={saveAge}>{t('set.save')}</button>
          )}
          <p className="small">{t('set.soon')}</p>
        </div>
      </section>

      <section className="stack-sm" aria-labelledby="general-title">
        <h2 id="general-title" className="eyebrow">{t('set.general')}</h2>
        <div className="list">
          <div className="list-item" style={{ cursor: 'default' }}><span className="grow"><span className="title">{t('set.username')}</span></span><span className="small">{user.username}</span></div>
          <Link to="/subscribe" className="list-item"><span className="grow"><span className="title">{t('set.subscription')}</span></span><span className="small">{user.subscription?.status === 'active' ? t('nav.support') : t('set.freePlan')}</span><ChevronIcon /></Link>
          <Link to="/privacy" className="list-item"><span className="grow"><span className="title">{t('footer.privacy')}</span></span><ChevronIcon /></Link>
          <Link to="/our-content" className="list-item"><span className="grow"><span className="title">{t('set.whoChecks')}</span></span><ChevronIcon /></Link>
        </div>
      </section>

      <section className="stack-sm" aria-labelledby="account-title">
        <h2 id="account-title" className="eyebrow">{t('set.account')}</h2>
        <button type="button" className="btn btn-block" onClick={async () => { await logOut(); navigate('/welcome', { replace: true }); }}>{t('set.logout')}</button>
        {!confirmDelete ? (
          <button type="button" className="btn btn-danger btn-block" onClick={() => setConfirmDelete(true)}>{t('set.delete')}</button>
        ) : (
          <div className="alert stack-sm" role="alert">
            <strong>{t('set.deleteConfirm')}</strong>
            <span>{t('set.cantUndo')}</span>
            <div className="row">
              <button type="button" className="btn btn-danger" onClick={remove}>{t('set.yesDelete')}</button>
              <button type="button" className="btn" onClick={() => setConfirmDelete(false)}>{t('set.cancel')}</button>
            </div>
          </div>
        )}
        {error && <p className="error" role="alert">{t(error)}</p>}
      </section>
    </div>
  );
}
