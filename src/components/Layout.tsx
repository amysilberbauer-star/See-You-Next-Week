import { Link, NavLink, Outlet } from 'react-router-dom';
import { SITE } from '../data/site';
import { ageGroupFor, AGE_GROUP_LABEL } from '../lib/types';
import { useUser } from '../state/user';
import { HelpBubble } from './HelpBubble';
import { CompassIcon, GearIcon, HeartIcon, HomeIcon, PhoneIcon, SheetIcon } from './Icons';

export function Layout() {
  const { user } = useUser();

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to={user ? '/' : '/welcome'} className="brand">
            <span style={{ color: 'var(--green)', display: 'flex' }}><HeartIcon /></span>
            {SITE.name}
          </Link>
          {user && (
            <nav className="topnav" aria-label="Main">
              <NavLink to="/" end>Home</NavLink>
              <NavLink to="/my-work">My work</NavLink>
              <NavLink to="/support">Focused support</NavLink>
            </nav>
          )}
          <div className="topbar-actions">
            <Link to="/help" className="btn btn-primary help-btn">
              <PhoneIcon size={16} /> Get help now
            </Link>
            {user && (
              <>
                <Link to="/settings" className="chip desktop-only" title="Age group, change in Settings">
                  {AGE_GROUP_LABEL[ageGroupFor(user.age)].split(' · ')[1] ?? 'Adults'}
                </Link>
                <Link to="/settings" className="icon-link desktop-only" aria-label="Settings"><GearIcon /></Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main id="main" className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <Link to="/our-content">Every video is checked and approved by a registered psychologist</Link>
          <Link to="/privacy">Privacy policy for parents</Link>
          <Link to="/help">Helplines</Link>
          <span>{SITE.organisation}</span>
        </div>
      </footer>

      {user && (
        <nav className="bottomnav" aria-label="Main">
          <NavLink to="/" end><HomeIcon />Home</NavLink>
          <NavLink to="/my-work"><SheetIcon />My work</NavLink>
          <NavLink to="/support"><CompassIcon />Support</NavLink>
          <NavLink to="/settings"><GearIcon />Settings</NavLink>
        </nav>
      )}

      <HelpBubble />
    </div>
  );
}
