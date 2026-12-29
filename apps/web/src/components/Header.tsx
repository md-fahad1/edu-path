'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { SITE_NAME, cn } from '@/lib/utils';
import { btnClass } from './ui';
import { SearchBox } from './SearchBox';
import { ThemeControls } from './ThemeControls';
import { T } from './Lang';

const NAV = [
  { href: '/hsc', label: 'এইচএসসি' },
  { href: '/bcs', label: 'বিসিএস' },
  { href: '/admission', label: 'ভর্তি পরীক্ষা' },
  { href: '/practice', label: 'প্র্যাকটিস' },
  { href: '/model-test', label: 'মডেল টেস্ট' },
  { href: '/grammar', label: 'গ্রামার' },
  { href: '/interview', label: 'ইন্টারভিউ' },
  { href: '/pricing', label: 'প্রিমিয়াম' },
];

// শুধু লগইন করা ইউজারের জন্য
const ACCOUNT = [
  { href: '/dashboard', label: 'ড্যাশবোর্ড' },
  { href: '/challenge', label: 'চ্যালেঞ্জ' },
  { href: '/leaderboard', label: 'লিডারবোর্ড' },
  { href: '/notebook', label: 'নোটবুক' },
  { href: '/bookmarks', label: 'বুকমার্ক' },
  { href: '/profile', label: 'প্রোফাইল' },
];

const iconBtn = 'grid size-9 shrink-0 place-items-center rounded-lg text-slate-700 hover:bg-slate-100';
const icon = (d: string) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d={d} /></svg>
);

export function Header() {
  const [panel, setPanel] = useState<'menu' | 'search' | 'account' | null>(null);
  const path = usePathname();
  const router = useRouter();
  const { user, ready, logout } = useAuth();
  const ref = useRef<HTMLElement>(null);
  const toggle = (p: 'menu' | 'search' | 'account') => setPanel((x) => (x === p ? null : p));
  const active = (href: string) => path === href || path.startsWith(`${href}/`);
  const nav = NAV.filter((n) => user?.role !== 'ADMIN' || n.href !== '/practice');

  useEffect(() => setPanel(null), [path]);

  useEffect(() => {
    if (!panel) return;
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setPanel(null); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setPanel(null); };
    document.addEventListener('mousedown', down);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', down); document.removeEventListener('keydown', key); };
  }, [panel]);

  const item = (href: string, label: string) => (
    <Link key={href} href={href} aria-current={active(href) ? 'page' : undefined} onClick={() => setPanel(null)}
      className={cn('block rounded-lg px-3 py-2.5 text-[15px] font-medium', active(href) ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-100')}>
      <T>{label}</T>
    </Link>
  );

  const accountLinks = user && (
    <>
      {ACCOUNT.filter((n) => user.role !== 'ADMIN' || n.href === '/profile').map((n) => item(n.href, n.label))}
      {(user.role === 'ADMIN' || user.role === 'TEACHER') && item('/admin', 'অ্যাডমিন প্যানেল')}
      <button type="button" className="block w-full rounded-lg px-3 py-2.5 text-left text-[15px] font-medium text-rose-600 hover:bg-rose-50"
        onClick={async () => { setPanel(null); await logout(); router.push('/'); }}>
        <T>লগআউট</T>
      </button>
    </>
  );

  return (
    <header ref={ref} className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-3 sm:h-16 sm:px-6">
        <button type="button" className={cn(iconBtn, 'xl:hidden')} aria-label="মেনু" aria-expanded={panel === 'menu'} onClick={() => toggle('menu')}>
          {icon(panel === 'menu' ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16')}
        </button>

        <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-bold text-brand-700">
          <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-white">শ</span>
          <span className="hidden whitespace-nowrap min-[440px]:inline">{SITE_NAME}</span>
        </Link>

        <nav className="ml-6 hidden h-full items-stretch xl:flex" aria-label="প্রধান মেনু">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? 'page' : undefined}
              className={cn('flex items-center whitespace-nowrap border-b-2 px-3 text-[15px] font-medium transition-colors',
                active(n.href) ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900')}>
              <T>{n.label}</T>
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button type="button" className={iconBtn} aria-label="সার্চ" aria-expanded={panel === 'search'} onClick={() => toggle('search')}>
            {icon('M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4')}
          </button>
          <ThemeControls />
          {!ready ? <span className="skeleton h-9 w-20" /> : user ? (
            <div className="relative">
              <button type="button" aria-label="অ্যাকাউন্ট মেনু" aria-expanded={panel === 'account'} onClick={() => toggle('account')}
                className="grid size-9 place-items-center rounded-full bg-brand-600 font-semibold uppercase text-white">
                {Array.from(user.name || 'U')[0]}
              </button>
              {panel === 'account' && (
                <div className="absolute right-0 top-11 z-50 max-h-[75vh] w-56 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  <p className="truncate border-b border-slate-200 px-3 pb-2 font-semibold text-slate-900">{user.name}</p>
                  {accountLinks}
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="hidden whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 sm:block"><T>লগইন</T></Link>
              <Link href="/register" className={btnClass('primary', 'sm', 'whitespace-nowrap')}><T>রেজিস্টার</T></Link>
            </>
          )}
        </div>
      </div>

      {panel === 'search' && (
        <div className="absolute inset-x-0 top-full border-b border-slate-200 bg-white p-3 shadow-lg">
          <div className="mx-auto max-w-2xl"><SearchBox /></div>
        </div>
      )}

      {panel === 'menu' && (
        <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-slate-200 bg-white p-3 shadow-lg xl:hidden">
          <nav className="mx-auto grid max-w-2xl grid-cols-2 gap-1" aria-label="মোবাইল মেনু">
            {nav.map((n) => item(n.href, n.label))}
          </nav>
          {!user && ready && (
            <div className="mx-auto mt-3 max-w-2xl border-t border-slate-200 pt-3 sm:hidden">{item('/login', 'লগইন')}</div>
          )}
        </div>
      )}
    </header>
  );
}