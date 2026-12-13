import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CHILDLINE, EMERGENCY, HELPLINES, SADAG } from '../data/helplines';

/** Crisis and abuse lines, fixed bottom-left on every page. */
export function HelpBubble() {
  const [open, setOpen] = useState(false);
  const gbv = HELPLINES.find((h) => h.id === 'gbv')!;

  return (
    <aside className="help-bubble" aria-label="Crisis and abuse helplines">
      <div className="help-bubble-box">
        <div className="help-bubble-head">
          <span>
            <strong>Need help?</strong> Childline <a href={`tel:${CHILDLINE.tel}`}>{CHILDLINE.number}</a> · Crisis{' '}
            <a href={`tel:${SADAG.tel}`}>{SADAG.number}</a>
          </span>
          <button type="button" className="help-bubble-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? 'Less' : 'More'}
          </button>
        </div>
        {open && (
          <ul style={{ paddingRight: 8, paddingBottom: 4 }}>
            <li>Abuse (GBV Command Centre): <a href={`tel:${gbv.tel}`}>{gbv.number}</a></li>
            {EMERGENCY.map((h) => (
              <li key={h.id}>{h.name}: <a href={`tel:${h.tel}`}>{h.number}</a></li>
            ))}
            <li><Link to="/help">All helplines and what to do</Link></li>
          </ul>
        )}
      </div>
    </aside>
  );
}
