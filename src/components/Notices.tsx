import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CHILDLINE, NOT_EMERGENCY_TEXT, SADAG } from '../data/helplines';
import { SITE } from '../data/site';
import { ShieldIcon } from './Icons';

/** Small, always-visible line saying who signed off the videos. */
export function ReviewedBadge() {
  return (
    <Link to="/our-content" className="badge">
      <ShieldIcon /> Every video is checked and approved by a registered psychologist
    </Link>
  );
}

/** Shown on Focused support pages: helplines and "not an emergency service". */
export function SafetyNotice({ sensitive = false }: { sensitive?: boolean }) {
  return (
    <div className="alert" role="note">
      <strong>{NOT_EMERGENCY_TEXT}</strong>
      <br />
      Childline (children and teens): <a href={`tel:${CHILDLINE.tel}`}><strong>{CHILDLINE.number}</strong></a> · SADAG crisis line:{' '}
      <a href={`tel:${SADAG.tel}`}><strong>{SADAG.number}</strong></a>, free, 24 hours.
      {sensitive && (
        <>
          <br />
          This topic talks about things that can be hard to hear. Watch it with a grown-up you trust if you can, and stop any time.
        </>
      )}
    </div>
  );
}

/** One-time pop-up after sign-up. */
export function SignOffModal({ onClose }: { onClose: () => void }) {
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
        <h2 id="signoff-title" className="h2" style={{ fontSize: 22 }}>Welcome to {SITE.name}</h2>
        <p>
          Every video, activity and reflection sheet is checked and approved by a registered psychologist, {SITE.clinicalLead.name} ({SITE.clinicalLead.council} {SITE.clinicalLead.registration}), before you see it.
        </p>
        <p className="small">You can read this again any time on the <Link to="/our-content" onClick={onClose}>Our content</Link> page.</p>
        <button ref={button} type="button" className="btn btn-primary btn-block" onClick={onClose}>Okay, let's start</button>
      </div>
    </div>
  );
}
