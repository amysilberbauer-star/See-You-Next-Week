import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CHILDLINE, EMERGENCY, HELPLINES, SADAG } from '../data/helplines';
import { useT } from '../i18n';

/** Crisis and abuse lines, fixed bottom-left on every page. */
export function HelpBubble() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const gbv = HELPLINES.find((h) => h.id === 'gbv')!;

  return (
    <aside className="help-bubble" aria-label={t('bubble.label')}>
      <div className="help-bubble-box">
        <div className="help-bubble-head">
          <span>
            <strong>{t('bubble.needHelp')}</strong> {t('bubble.childline')} <a href={`tel:${CHILDLINE.tel}`}>{CHILDLINE.number}</a> · {t('bubble.crisis')}{' '}
            <a href={`tel:${SADAG.tel}`}>{SADAG.number}</a>
          </span>
          <button type="button" className="help-bubble-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? t('bubble.less') : t('bubble.more')}
          </button>
        </div>
        {open && (
          <ul style={{ paddingRight: 8, paddingBottom: 4 }}>
            <li>{t('bubble.abuse')}: <a href={`tel:${gbv.tel}`}>{gbv.number}</a></li>
            {EMERGENCY.map((h) => (
              <li key={h.id}>{t(`line.${h.id}.name`)}: <a href={`tel:${h.tel}`}>{h.number}</a></li>
            ))}
            <li><Link to="/help">{t('bubble.all')}</Link></li>
          </ul>
        )}
      </div>
    </aside>
  );
}
