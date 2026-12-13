import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ReviewedBadge } from '../components/Notices';
import { LanguagePicker, useT } from '../i18n';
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
  const { t } = useT();
  return (
    <div className="narrow stack" style={{ gap: 24, paddingTop: 12 }}>
      <h1 className="h1">{t('welcome.title')}</h1>
      <p className="lead">{t('welcome.lead')}</p>
      <ReviewedBadge />
      <div className="stack-sm">
        <Link to="/sign-up" className="btn btn-primary btn-block">{t('welcome.signUp')}</Link>
        <Link to="/log-in" className="btn btn-block">{t('welcome.logIn')}</Link>
      </div>
      <p className="small">
        {t('welcome.privacyNote')}{' '}
        <Link to="/privacy">{t('footer.privacy')}</Link>
      </p>
      <div className="stack-sm">
        <span id="welcome-lang" className="eyebrow">{t('welcome.language')}</span>
        <LanguagePicker labelId="welcome-lang" />
      </div>
    </div>
  );
}

export function SignUp() {
  const { signUp } = useUser();
  const { t } = useT();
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
    if (age === null) return setError('err.age');
    if (minor && !guardianAware) return setError('err.guardian');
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
      <p className="eyebrow">{t('signup.step', { n: step })}</p>
      {step === 1 ? (
        <form className="stack" style={{ gap: 22 }} onSubmit={next} noValidate>
          <h1 className="h1">{t('signup.age')}</h1>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="sr-only">{t('signup.ageLegend')}</legend>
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
              <span><strong>{t('signup.guardian')}</strong><br /><span className="small">{t('signup.guardianHint')}</span></span>
            </label>
          )}

          {error && <p className="error" role="alert">{t(error)}</p>}
          <button type="submit" className="btn btn-primary btn-block">{t('signup.next')}</button>
          <p className="small">{t('signup.haveAccount')} <Link to="/log-in">{t('signup.logIn')}</Link></p>
        </form>
      ) : (
        <form className="stack" style={{ gap: 18 }} onSubmit={submit} noValidate>
          <h1 className="h1">{t('signup.chooseName')}</h1>
          <div className="tint">{t('signup.nameTip')}</div>
          <div className="field">
            <label htmlFor="username">{t('signup.username')}</label>
            <div className="row" style={{ flexWrap: 'nowrap' }}>
              <input id="username" className="input" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" autoCapitalize="off" spellCheck={false} maxLength={20} aria-describedby="username-hint" />
              <button type="button" className="btn" style={{ flexShrink: 0 }} onClick={() => setUsername(suggestUsername())}>{t('signup.suggest')}</button>
            </div>
            <span id="username-hint" className="hint">{t('signup.usernameHint')}</span>
          </div>
          <div className="field">
            <label htmlFor="password">{t('signup.password')}</label>
            <input id="password" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" aria-describedby="password-hint" />
            <span id="password-hint" className="hint">{t('signup.passwordHint')}</span>
          </div>
          {error && <p className="error" role="alert">{t(error)}</p>}
          <button type="submit" className="btn btn-primary btn-block" disabled={busy}>{busy ? t('signup.busy') : t('signup.submit')}</button>
          <button type="button" className="link-btn" onClick={() => { setStep(1); setError(null); }}>{t('signup.back')}</button>
          {backend.kind === 'local' && <p className="small">{t('testMode.account')}</p>}
        </form>
      )}
    </div>
  );
}

export function LogIn() {
  const { logIn } = useUser();
  const { t } = useT();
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
      <h1 className="h1">{t('login.title')}</h1>
      <div className="field">
        <label htmlFor="li-username">{t('signup.username')}</label>
        <input id="li-username" className="input" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" autoCapitalize="off" spellCheck={false} />
      </div>
      <div className="field">
        <label htmlFor="li-password">{t('signup.password')}</label>
        <input id="li-password" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
      </div>
      {error && <p className="error" role="alert">{t(error)}</p>}
      <button type="submit" className="btn btn-primary btn-block" disabled={busy}>{busy ? t('login.busy') : t('login.submit')}</button>
      <p className="small">{t('login.new')} <Link to="/sign-up">{t('login.make')}</Link></p>
    </form>
  );
}
