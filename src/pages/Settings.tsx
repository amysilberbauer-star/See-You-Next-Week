import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronIcon } from '../components/Icons';
import { SITE } from '../data/site';
import { ageGroupFor, AGE_GROUP_LABEL } from '../lib/types';
import { useUser } from '../state/user';

const AGES = Array.from({ length: 13 }, (_, i) => i + 6);

export function Settings() {
  const { user, update, logOut, deleteAccount } = useUser();
  const navigate = useNavigate();
  const [pendingAge, setPendingAge] = useState<number | null>(null);
  const [guardianAware, setGuardianAware] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (!user) return null;

  const needsConsent = pendingAge !== null && pendingAge < 18 && !user.guardianAwareAt;

  async function saveAge() {
    if (pendingAge === null) return;
    if (needsConsent && !guardianAware) return setError('Please tick the box first.');
    await update({ age: pendingAge, guardianAwareAt: needsConsent ? new Date().toISOString() : user!.guardianAwareAt });
    setPendingAge(null);
    setGuardianAware(false);
    setError(null);
  }

  async function remove() {
    const problem = await deleteAccount();
    if (problem) return setError(problem);
    navigate('/welcome', { replace: true });
  }

  return (
    <div className="narrow stack" style={{ gap: 26 }}>
      <h1 className="h1">Settings</h1>

      <section className="stack-sm" aria-labelledby="age-title">
        <h2 id="age-title" className="eyebrow">Age group</h2>
        <p className="small">This changes the videos, words and activities you see. You are in: <strong style={{ color: 'var(--ink)' }}>{AGE_GROUP_LABEL[ageGroupFor(user.age)]}</strong></p>
        <div className="card pad stack">
          <label className="label" htmlFor="age">My age</label>
          <select id="age" className="select" value={pendingAge ?? user.age} onChange={(e) => { setPendingAge(Number(e.target.value)); setError(null); }}>
            {AGES.map((a) => <option key={a} value={a}>{a === 18 ? '18 or older' : a}</option>)}
          </select>
          {needsConsent && (
            <label className="check">
              <input type="checkbox" checked={guardianAware} onChange={(e) => setGuardianAware(e.target.checked)} />
              <span>My parent or guardian knows I am using {SITE.name}.</span>
            </label>
          )}
          {pendingAge !== null && pendingAge !== user.age && (
            <button type="button" className="btn btn-primary" onClick={saveAge}>Save</button>
          )}
          <p className="small">Courses for teens and adults are coming soon.</p>
        </div>
      </section>

      <section className="stack-sm" aria-labelledby="general-title">
        <h2 id="general-title" className="eyebrow">General</h2>
        <div className="list">
          <div className="list-item" style={{ cursor: 'default' }}><span className="grow"><span className="title">Username</span></span><span className="small">{user.username}</span></div>
          <div className="list-item" style={{ cursor: 'default' }}><span className="grow"><span className="title">Language</span></span><span className="small">English (more coming)</span></div>
          <Link to="/subscribe" className="list-item"><span className="grow"><span className="title">Subscription</span></span><span className="small">{user.subscription?.status === 'active' ? 'Focused support' : 'Free plan'}</span><ChevronIcon /></Link>
          <Link to="/privacy" className="list-item"><span className="grow"><span className="title">Privacy policy for parents</span></span><ChevronIcon /></Link>
          <Link to="/our-content" className="list-item"><span className="grow"><span className="title">Who checks our videos</span></span><ChevronIcon /></Link>
        </div>
      </section>

      <section className="stack-sm" aria-labelledby="account-title">
        <h2 id="account-title" className="eyebrow">Account</h2>
        <button type="button" className="btn btn-block" onClick={async () => { await logOut(); navigate('/welcome', { replace: true }); }}>Log out</button>
        {!confirmDelete ? (
          <button type="button" className="btn btn-danger btn-block" onClick={() => setConfirmDelete(true)}>Delete my account</button>
        ) : (
          <div className="alert stack-sm" role="alert">
            <strong>Delete your account and everything saved in it?</strong>
            <span>This can't be undone.</span>
            <div className="row">
              <button type="button" className="btn btn-danger" onClick={remove}>Yes, delete it</button>
              <button type="button" className="btn" onClick={() => setConfirmDelete(false)}>Cancel</button>
            </div>
          </div>
        )}
        {error && <p className="error" role="alert">{error}</p>}
      </section>
    </div>
  );
}
