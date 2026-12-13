import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ReviewedBadge } from '../components/Notices';
import { SITE } from '../data/site';
import { backend } from '../lib/backend';
import { useUser } from '../state/user';

const AGES = Array.from({ length: 13 }, (_, i) => i + 6); // 6 to 18

const WORDS_A = ['Brave', 'Calm', 'Kind', 'Bright', 'Gentle', 'Happy', 'Quiet', 'Strong'];
const WORDS_B = ['River', 'Lion', 'Baobab', 'Sunbird', 'Mountain', 'Protea', 'Star', 'Ocean'];
function suggestUsername() {
  const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];
  return `${pick(WORDS_A)}${pick(WORDS_B)}${Math.floor(10 + Math.random() * 90)}`;
}

export function Welcome() {
  return (
    <div className="narrow stack" style={{ gap: 24, paddingTop: 12 }}>
      <h1 className="h1">A quiet space for you and your feelings.</h1>
      <p className="lead">
        Short videos from a counsellor, with an activity to do after each one. Two courses are free for everyone, always.
      </p>
      <ReviewedBadge />
      <div className="stack-sm">
        <Link to="/sign-up" className="btn btn-primary btn-block">Make an account</Link>
        <Link to="/log-in" className="btn btn-block">I already have an account</Link>
      </div>
      <p className="small">
        You only need a username and your age. We never ask for your real name, school or address.{' '}
        <Link to="/privacy">Privacy policy for parents</Link>
      </p>
    </div>
  );
}

export function SignUp() {
  const { signUp } = useUser();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [age, setAge] = useState<number | null>(null);
  const [guardianAware, setGuardianAware] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const minor = age !== null && age < 18;

  function next(e: FormEvent) {
    e.preventDefault();
    if (age === null) return setError('Please choose your age.');
    if (minor && !guardianAware) return setError('Please tick the box to say your parent or guardian knows you are using this app.');
    setError(null);
    setStep(2);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const problem = await signUp({ username: username.trim(), password, age: age!, guardianAware });
    setBusy(false);
    if (problem) return setError(problem);
    navigate('/', { replace: true });
  }

  return (
    <div className="narrow stack" style={{ gap: 22 }}>
      <p className="eyebrow">Step {step} of 2</p>
      {step === 1 ? (
        <form className="stack" style={{ gap: 22 }} onSubmit={next} noValidate>
          <h1 className="h1">How old are you?</h1>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="sr-only">Your age</legend>
            <div className="choices">
              {AGES.map((a) => (
                <button key={a} type="button" className="choice" aria-pressed={age === a} onClick={() => { setAge(a); setError(null); }}>
                  {a === 18 ? '18+' : a}
                </button>
              ))}
            </div>
          </fieldset>

          {minor && (
            <label className="check">
              <input type="checkbox" checked={guardianAware} onChange={(e) => { setGuardianAware(e.target.checked); setError(null); }} />
              <span><strong>My parent or guardian knows I am using {SITE.name}.</strong><br /><span className="small">If they don't know yet, show them this page first.</span></span>
            </label>
          )}

          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary btn-block">Next</button>
          <p className="small">Already have an account? <Link to="/log-in">Log in</Link></p>
        </form>
      ) : (
        <form className="stack" style={{ gap: 18 }} onSubmit={submit} noValidate>
          <h1 className="h1">Choose a username</h1>
          <div className="tint">Don't use your real name. Make up a name that only you will know is you.</div>
          <div className="field">
            <label htmlFor="username">Username</label>
            <div className="row" style={{ flexWrap: 'nowrap' }}>
              <input id="username" className="input" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" autoCapitalize="off" spellCheck={false} maxLength={20} aria-describedby="username-hint" />
              <button type="button" className="btn" style={{ flexShrink: 0 }} onClick={() => setUsername(suggestUsername())}>Suggest one</button>
            </div>
            <span id="username-hint" className="hint">3 to 20 letters or numbers.</span>
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" aria-describedby="password-hint" />
            <span id="password-hint" className="hint">At least 8 characters. Write it down somewhere safe: we can't reset it without an email.</span>
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary btn-block" disabled={busy}>{busy ? 'Making your account…' : 'Make my account'}</button>
          <button type="button" className="link-btn" onClick={() => { setStep(1); setError(null); }}>Back</button>
          {backend.kind === 'local' && <p className="small">Test mode: this account is saved in this browser only.</p>}
        </form>
      )}
    </div>
  );
}

export function LogIn() {
  const { logIn } = useUser();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const problem = await logIn(username, password);
    setBusy(false);
    if (problem) return setError(problem);
    navigate('/', { replace: true });
  }

  return (
    <form className="narrow stack" style={{ gap: 18 }} onSubmit={submit} noValidate>
      <h1 className="h1">Welcome back</h1>
      <div className="field">
        <label htmlFor="li-username">Username</label>
        <input id="li-username" className="input" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" autoCapitalize="off" spellCheck={false} />
      </div>
      <div className="field">
        <label htmlFor="li-password">Password</label>
        <input id="li-password" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-primary btn-block" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
      <p className="small">New here? <Link to="/sign-up">Make an account</Link></p>
    </form>
  );
}
