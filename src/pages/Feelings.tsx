import { useState } from 'react';
import { LockIcon } from '../components/Icons';
import { CHILDLINE } from '../data/helplines';
import { useT } from '../i18n';
import {
  clearFeelings, dayKey, EMOTIONS, hardPattern, isHard, lastDays, loadFeelings, MAX_PER_DAY, saveFeelings,
  type EmotionId, type FeelingsLog,
} from '../lib/feelings';
import { useUser } from '../state/user';

const colourOf = (id: EmotionId) => EMOTIONS.find((e) => e.id === id)!.colour;

export function Feelings() {
  const { user } = useUser();
  const { t, tx, lang } = useT();
  const [log, setLog] = useState<FeelingsLog>(() => (user ? loadFeelings(user.id) : {}));
  const [note, setNote] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  if (!user) return null;

  const today = dayKey();
  const picked = log[today] ?? [];

  function toggle(id: EmotionId) {
    let next: EmotionId[];
    if (picked.includes(id)) next = picked.filter((p) => p !== id);
    else if (picked.length >= MAX_PER_DAY) return setNote(t('feel.max'));
    else next = [...picked, id];
    const updated = { ...log, [today]: next };
    setLog(updated);
    saveFeelings(user!.id, updated);
    setNote(next.length ? t('feel.saved') : null);
  }

  function clearAll() {
    clearFeelings(user!.id);
    setLog({});
    setNote(null);
    setConfirmClear(false);
  }

  const childline = <a href={`tel:${CHILDLINE.tel}`}><strong>{CHILDLINE.number}</strong></a>;
  const pattern = hardPattern(log);
  const hardToday = picked.some(isHard);
  // Browsers rarely have isiZulu/isiXhosa day names, so they come from our dictionaries.
  const dayName = (d: Date) => lang === 'en'
    ? new Intl.DateTimeFormat('en-ZA', { weekday: 'short', day: 'numeric', month: 'short' }).format(d)
    : `${t(`day.${d.getDay()}`)} ${d.getDate()}/${d.getMonth() + 1}`;

  return (
    <div className="narrow stack" style={{ gap: 22 }}>
      <div className="stack-sm">
        <h1 className="h1">{t('feel.title')}</h1>
        <p className="lead">{t('feel.pick')}</p>
      </div>

      <div className="feelings" role="group" aria-label={t('feel.title')}>
        {EMOTIONS.map((e) => (
          <button key={e.id} type="button" className="feeling" aria-pressed={picked.includes(e.id)} onClick={() => toggle(e.id)}>
            <i style={{ background: e.colour }} aria-hidden="true" />
            {t(`emo.${e.id}`)}
          </button>
        ))}
      </div>
      <p className="small" role="status" style={{ minHeight: 20 }}>{note}</p>

      {(pattern || hardToday) && (
        <p className="tint">{tx(pattern ? 'feel.pattern' : 'feel.hardToday', { number: childline })}</p>
      )}

      <section className="stack-sm" aria-labelledby="week-title">
        <h2 id="week-title" className="eyebrow">{t('feel.week')}</h2>
        <ul className="list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {lastDays(7).map((d, i) => {
            const day = log[dayKey(d)] ?? [];
            return (
              <li key={dayKey(d)} className="list-item" style={{ cursor: 'default', minHeight: 52 }}>
                <span className="small feeling-day" style={{ fontWeight: i === 0 ? 700 : 500 }}>
                  {i === 0 ? t('feel.today') : dayName(d)}
                </span>
                <span className="feeling-tags">
                  {day.length === 0
                    ? <span className="small">{t('feel.none')}</span>
                    : day.map((id) => (
                      <span key={id} className="feeling-tag"><i style={{ background: colourOf(id) }} aria-hidden="true" />{t(`emo.${id}`)}</span>
                    ))}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="small row" style={{ gap: 6, flexWrap: 'nowrap', alignItems: 'flex-start' }}><span style={{ display: 'flex', marginTop: 2 }}><LockIcon size={14} /></span>{t('feel.private')}</p>

      {!confirmClear ? (
        <button type="button" className="link-btn" style={{ alignSelf: 'flex-start' }} onClick={() => setConfirmClear(true)}>{t('feel.clear')}</button>
      ) : (
        <div className="alert stack-sm" role="alert">
          <strong>{t('feel.clearConfirm')}</strong>
          <span>{t('set.cantUndo')}</span>
          <div className="row">
            <button type="button" className="btn btn-danger" onClick={clearAll}>{t('feel.yes')}</button>
            <button type="button" className="btn" onClick={() => setConfirmClear(false)}>{t('set.cancel')}</button>
          </div>
        </div>
      )}
    </div>
  );
}
