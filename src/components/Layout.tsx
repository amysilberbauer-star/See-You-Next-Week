import { Link, NavLink, Outlet } from 'react-router-dom';
import { SITE } from '../data/site';
import { useT } from '../i18n';
import { ageGroupFor } from '../lib/types';
import { useUser } from '../state/user';
import { HelpBubble } from './HelpBubble';
import { CompassIcon, GearIcon, HeartIcon, HomeIcon, PhoneIcon, SheetIcon } from './Icons';
import { Logo } from './Logo';

export function Layout() {
  const { user } = useUser();
  const { t } = useT();

  return (
    <div className="app">
      <a className="skip-link" href="#main">{t('header.skip')}</a>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to={user ? '/' : '/welcome'} className="brand">
            <Logo />
          </Link>
          {user && (
            <nav className="topnav" aria-label={t('nav.main')}>
              <NavLink to="/" end>{t('nav.home')}</NavLink>
              <NavLink to="/support">{t('nav.support')}</NavLink>
              <NavLink to="/my-sessions">{t('nav.sessions')}</NavLink>
              <NavLink to="/feelings">{t('nav.feelings')}</NavLink>
            </nav>
          )}
          <div className="topbar-actions">
            <Link to="/help" className="btn btn-primary help-btn">
              <PhoneIcon size={16} /> <span className="desktop-only">{t('header.getHelp')}</span><span className="mobile-only">{t('header.getHelpShort')}</span>
            </Link>
            {user && (
              <>
                <Link to="/settings" className="chip desktop-only" title={t('header.ageTitle')}>
                  {t(`age.${ageGroupFor(user.age)}Short`)}
                </Link>
                <Link to="/settings" className="icon-link desktop-only" aria-label={t('nav.settings')}><GearIcon /></Link>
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
          <Link to="/our-content">{t('approved')}</Link>
          <Link to="/privacy">{t('footer.privacy')}</Link>
          <Link to="/help">{t('footer.helplines')}</Link>
          <span>{SITE.organisation}</span>
        </div>
      </footer>

      {user && (
        <nav className="bottomnav" aria-label={t('nav.main')}>
          <NavLink to="/" end><HomeIcon />{t('nav.home')}</NavLink>
          <NavLink to="/support"><CompassIcon />{t('nav.supportShort')}</NavLink>
          <NavLink to="/my-sessions"><SheetIcon />{t('nav.sessions')}</NavLink>
          <NavLink to="/feelings"><HeartIcon />{t('nav.feelings')}</NavLink>
          <NavLink to="/settings"><GearIcon />{t('nav.settings')}</NavLink>
        </nav>
      )}

      <HelpBubble />
    </div>
  );
}
