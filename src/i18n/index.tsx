import { createContext, Fragment, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { SITE } from '../data/site';
import { en, type Key } from './en';
import { xh } from './xh';
import { zu } from './zu';

export type Lang = 'en' | 'zu' | 'xh';
export type { Key };

export const LANGS: { code: Lang; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'zu', name: 'isiZulu' },
  { code: 'xh', name: 'isiXhosa' },
];

const DICTS: Record<Lang, Partial<Record<Key, string>>> = { en, zu, xh };
const STORAGE_KEY = 'syn.lang';

type Vars = Record<string, string | number>;
/** Translate a key. Unknown keys (e.g. a raw server message) come back unchanged. */
export type T = (key: Key | string, vars?: Vars) => string;

type Ctx = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: T;
  /** Like t, but {name} placeholders can be React nodes such as links. */
  tx: (key: Key, nodes: Record<string, ReactNode>) => ReactNode;
};

const LangContext = createContext<Ctx | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'zu' || saved === 'xh' || saved === 'en') return saved;
  } catch { /* storage blocked */ }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en-ZA' : lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* storage blocked */ }
  }, []);

  const raw = useCallback(
    (key: string) => (DICTS[lang] as Record<string, string | undefined>)[key] ?? (en as Record<string, string>)[key] ?? key,
    [lang],
  );

  const t = useCallback<T>((key, vars) => {
    const all: Vars = { app: SITE.name, ...vars };
    return raw(key).replace(/\{(\w+)\}/g, (m, k: string) => (k in all ? String(all[k]) : m));
  }, [raw]);

  const tx = useCallback<Ctx['tx']>((key, nodes) => {
    const parts = t(key, Object.fromEntries(Object.keys(nodes).map((k) => [k, `{${k}}`]))).split(/(\{\w+\})/);
    return parts.map((part, i) => {
      const name = /^\{(\w+)\}$/.exec(part)?.[1];
      return <Fragment key={i}>{name && name in nodes ? nodes[name] : part}</Fragment>;
    });
  }, [t]);

  const value = useMemo(() => ({ lang, setLang, t, tx }), [lang, setLang, t, tx]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useT(): Ctx {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useT must be used inside LanguageProvider');
  return ctx;
}

/** Three buttons: English, isiZulu, isiXhosa. */
export function LanguagePicker({ labelId }: { labelId: string }) {
  const { lang, setLang } = useT();
  return (
    <div className="lang-picker" role="group" aria-labelledby={labelId}>
      {LANGS.map((l) => (
        <button key={l.code} type="button" className="choice" lang={l.code} aria-pressed={lang === l.code} onClick={() => setLang(l.code)}>
          {l.name}
        </button>
      ))}
    </div>
  );
}
