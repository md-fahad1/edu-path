'use client';
import { useEffect } from 'react';
import { useLang, useT } from '@/lib/lang';

export function T({ children }: { children: string }) {
  const t = useT();
  return <>{t(children)}</>;
}

export function LangToggle() {
  const { lang, setLang } = useLang();

  useEffect(() => {
    try { if (localStorage.getItem('lang') === 'en') setLang('en'); } catch {}
  }, [setLang]);

  return (
    <button type="button" onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
      aria-label={lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
      className="h-9 shrink-0 rounded-lg border border-slate-200 px-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100">
      {lang === 'bn' ? 'EN' : 'বাং'}
    </button>
  );
}