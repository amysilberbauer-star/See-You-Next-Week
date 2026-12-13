import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CHILDLINE, SADAG } from '../data/helplines';
import { SITE } from '../data/site';
import { useT } from '../i18n';
import { ShieldIcon } from './Icons';

/** "Name (HPCSA PS 0000000)", used wherever the psychologist is named. */
export function psychologistName(): string {
  const c = SITE.clinicalLead;
  return `${c.name} (${c.council} ${c.registration})`;
}

/** Small, always-visible line saying who signed off the videos. */
export function ReviewedBadge() {
  const { t } = useT();
  return (
    <Link to="/our-content" className="badge">
      <ShieldIcon /> {t('approved')}
    </Link>
  );
}

/** Shown on More focused support pages: helplines and "not an emergency service". */
export function SafetyNotice({ sensitive = false }: { sensitive?: boolean }) {
  const { t } = useT();
  return (
    <div className="alert" role="note">
      <strong>{t('notEmergency')}</strong>
      <br />
      {t('safety.childline')} <a href={`tel:${CHILDLINE.tel}`}><strong>{CHILDLINE.number}</strong></a> · {t('safety.sadag')}{' '}
      <a href={`tel:${SADAG.tel}`}><strong>{SADAG.number}</strong></a>, {t('safety.free24')}
      {sensitive && (
        <>
          <br />
          {t('safety.sensitive')}
        </>
      )}
    </div>
  );
}

/** One-time pop-up after sign-up. */
export function SignOffModal({ onClose }: { onClose: () => void }) {
  const { t } = useT();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    button.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="signoff-title">
        <span style={{ color: 'var(--green)' }}><ShieldIcon size={36} /></span>
        <h2 id="signoff-title" className="h2" style={{ fontSize: 22 }}>{t('modal.welcome')}</h2>
        <p>{t('modal.body', { person: psychologistName() })}</p>
        <p className="small">{t('modal.again')} <Link to="/our-content" onClick={onClose}>{t('modal.againLink')}</Link></p>
        <button ref={button} type="button" className="btn btn-primary btn-block" onClick={onClose}>{t('modal.start')}</button>
      </div>
    </div>
  );
}
