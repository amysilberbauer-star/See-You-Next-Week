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

      <FeelingsMix log={log} />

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

/** Ring of this week's feelings by how often each was chosen, with a count in the middle. */
function FeelingsMix({ log }: { log: FeelingsLog }) {
  const { t } = useT();
  const counts = new Map<EmotionId, number>();
  for (const d of lastDays(7)) for (const id of log[dayKey(d)] ?? []) counts.set(id, (counts.get(id) ?? 0) + 1);
  // Most chosen first; ties keep the order of the buttons.
  const rows = EMOTIONS.filter((e) => counts.has(e.id))
    .map((e) => ({ id: e.id, colour: e.colour, n: counts.get(e.id)! }))
    .sort((a, b) => b.n - a.n);
  const total = rows.reduce((s, r) => s + r.n, 0);

  const R = 54, C = 2 * Math.PI * R, gap = rows.length > 1 ? 3 : 0;
  let offset = 0;

  return (
    <section className="card pad stack-sm" aria-labelledby="mix-title">
      <h2 id="mix-title" className="eyebrow">{t('feel.mix')}</h2>
      {total === 0 ? (
        <p className="small">{t('feel.mixEmpty')}</p>
      ) : (
        <>
          <div className="mix">
            <svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label={`${t('feel.mix')}: ${rows.map((r) => `${t(`emo.${r.id}`)} ${r.n}`).join(', ')}`}>
              <circle r={R} cx="70" cy="70" fill="none" stroke="var(--bg)" strokeWidth="22" />
              {rows.map((r) => {
                const len = (r.n / total) * C;
                const arc = (
                  <circle key={r.id} r={R} cx="70" cy="70" fill="none" stroke={r.colour} strokeWidth="22"
                    strokeDasharray={`${Math.max(len - gap, 0.5)} ${C - len + gap}`} strokeDashoffset={-offset} transform="rotate(-90 70 70)">
                    <title>{`${t(`emo.${r.id}`)}: ${r.n}`}</title>
                  </circle>
                );
                offset += len;
                return arc;
              })}
              <text x="70" y="70" textAnchor="middle" fontSize="28" fontWeight="800" fill="var(--ink)">{total}</text>
              <text x="70" y="90" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--muted)">{t('feel.mixCount')}</text>
            </svg>
            <ul className="mix-list">
              {rows.map((r) => (
                <li key={r.id}><i style={{ background: r.colour }} aria-hidden="true" />{t(`emo.${r.id}`)}<em>{r.n}</em></li>
              ))}
            </ul>
          </div>
          <p className="small">{t('feel.mixHint')}</p>
        </>
      )}
    </section>
  );
}
