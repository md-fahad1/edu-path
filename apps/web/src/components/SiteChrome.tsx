'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { useAuth } from '@/lib/auth';
import { SITE_NAME, cn } from '@/lib/utils';
import { Header } from './Header';
import { ThemeControls } from './ThemeControls';
import { Loading } from './ui';
import { T } from './Lang';

const APP_PATHS = ['/admin', '/dashboard', '/notebook', '/bookmarks', '/profile', '/challenge', '/leaderboard'];
// super admin-এর জন্য বন্ধ
const STUDENT_PATHS = ['/dashboard', '/challenge', '/leaderboard', '/notebook', '/bookmarks', '/practice', '/onboarding'];
const under = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

const ICONS = {
  home: 'M3 11l9-8 9 8M5 10v10h14V10',
  target: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8z',
  trophy: 'M8 4h8v6a4 4 0 01-8 0zM8 6H4a4 4 0 004 5M16 6h4a4 4 0 01-4 5M12 14v5M8 20h8',
  book: 'M5 4h13v16H7a2 2 0 01-2-2zM9 4v13',
  mark: 'M6 3h12v18l-6-4-6 4z',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  chart: 'M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z',
  check: 'M9 12l2 2 4-4M12 21a9 9 0 100-18 9 9 0 000 18z',
  help: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.5 1.2-1.5 2M12 17h.01',
  upload: 'M12 16V4M7 9l5-5 5 5M4 20h16',
  pen: 'M4 20h4L20 8l-4-4L4 16z',
  chat: 'M4 5h16v11H9l-5 4z',
  list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  folder: 'M3 6h6l2 2h10v11H3z',
  flag: 'M5 21V4h13l-2 4 2 4H5',
  card: 'M3 6h18v12H3zM3 10h18',
};
type Item = { href: string; label: string; icon: keyof typeof ICONS; adminOnly?: boolean };
type Group = { title: string; staff?: boolean; items: Item[] };

const GROUPS: Group[] = [
  { title: 'সারসংক্ষেপ', staff: true, items: [{ href: '/admin', label: 'ওভারভিউ', icon: 'chart' }] },
  { title: 'কনটেন্ট', staff: true, items: [
    { href: '/admin/questions', label: 'প্রশ্ন', icon: 'help' },
    { href: '/admin/review', label: 'রিভিউ কিউ', icon: 'check' },
    { href: '/admin/imports', label: 'CSV ইমপোর্ট', icon: 'upload' },
    { href: '/admin/grammar', label: 'গ্রামার', icon: 'pen' },
    { href: '/admin/interview', label: 'ইন্টারভিউ', icon: 'chat' },
    { href: '/admin/tests', label: 'টেস্ট', icon: 'list' },
    { href: '/admin/catalog', label: 'ক্যাটালগ', icon: 'folder', adminOnly: true },
  ] },
  { title: 'পরিচালনা', staff: true, items: [
    { href: '/admin/users', label: 'ইউজার', icon: 'user', adminOnly: true },
    { href: '/admin/payments', label: 'পেমেন্ট ও প্ল্যান', icon: 'card', adminOnly: true },
    { href: '/admin/reports', label: 'রিপোর্ট', icon: 'flag', adminOnly: true },
  ] },
  { title: 'অ্যাকাউন্ট', items: [
    { href: '/dashboard', label: 'ড্যাশবোর্ড', icon: 'home' },
    { href: '/challenge', label: 'চ্যালেঞ্জ', icon: 'target' },
    { href: '/leaderboard', label: 'লিডারবোর্ড', icon: 'trophy' },
    { href: '/notebook', label: 'নোটবুক', icon: 'book' },
    { href: '/bookmarks', label: 'বুকমার্ক', icon: 'mark' },
    { href: '/profile', label: 'প্রোফাইল', icon: 'user' },
  ] },
];

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn('shrink-0', className)}>
      <path d={d} />
    </svg>
  );
}

export function SiteChrome({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const role = useAuth((s) => s.user?.role);
  const blocked = role === 'ADMIN' && (STUDENT_PATHS.some((p) => under(path, p)) || /^\/model-test\/[^/]+\/take/.test(path));

  useEffect(() => { if (blocked) router.replace('/admin'); }, [blocked, router]);

  if (blocked) return <Loading />;
  if (APP_PATHS.some((p) => under(path, p))) return <AppShell>{children}</AppShell>;
  return (
    <>
      <Header />
      <main id="main" className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      {footer}
    </>
  );
}

function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [drawer, setDrawer] = useState(false);
  const [mini, setMini] = useState(false);
  const [closed, setClosed] = useState<Record<string, boolean>>({});

  const isAdmin = user?.role === 'ADMIN';
  const staff = isAdmin || user?.role === 'TEACHER';
  const roleName = isAdmin ? 'সুপার অ্যাডমিন' : user?.role === 'TEACHER' ? 'টিচার' : 'শিক্ষার্থী';
  const isActive = (href: string) => (href === '/admin' ? path === href : under(path, href));
  const groups = GROUPS.filter((g) => !g.staff || staff)
    .map((g) => ({ ...g, items: g.items.filter((i) => (isAdmin ? !STUDENT_PATHS.includes(i.href) : !i.adminOnly)) }))
    .filter((g) => g.items.length);
  const current = groups.find((g) => g.items.some((i) => isActive(i.href)));
  const page = current?.items.find((i) => isActive(i.href));

  useEffect(() => setDrawer(false), [path]);
  useEffect(() => { try { setMini(localStorage.getItem('side-mini') === '1'); } catch {} }, []);
  const toggleMini = () => {
    setMini(!mini);
    try { localStorage.setItem('side-mini', mini ? '0' : '1'); } catch {}
  };

  const iconBtn = 'size-9 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100';

  return (
    <div className="min-h-screen">
      <aside className={cn('fixed inset-y-0 left-0 z-50 w-64 flex-col border-r border-slate-200 bg-white lg:flex', drawer ? 'flex shadow-2xl' : 'hidden', mini && 'lg:w-[4.5rem]')}>
        <Link href={isAdmin ? '/admin' : '/dashboard'} className={cn('flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 px-4', mini && 'lg:justify-center lg:px-0')}>
          <span className="grid size-9 place-items-center rounded-xl bg-brand-600 text-lg font-bold text-white">শ</span>
          <span className={cn('leading-tight', mini && 'lg:hidden')}>
            <span className="block font-bold text-slate-900">{SITE_NAME}</span>
            <span className="block text-xs text-slate-500"><T>{staff ? 'ম্যানেজমেন্ট প্যানেল' : 'আমার পড়াশোনা'}</T></span>
          </span>
        </Link>

        <nav aria-label="অ্যাপ মেনু" className="flex-1 space-y-4 overflow-y-auto px-3 py-4 [scrollbar-width:thin]">
          {groups.map((g) => {
            const open = !closed[g.title];
            return (
              <div key={g.title}>
                <button type="button" aria-expanded={open} onClick={() => setClosed({ ...closed, [g.title]: open })}
                  className={cn('mb-1 flex w-full items-center justify-between rounded px-3 py-1 text-xs font-semibold text-slate-500 hover:text-slate-900', mini && 'lg:hidden')}>
                  <T>{g.title}</T>
                  <Icon d="M9 6l6 6-6 6" className={cn('size-3.5 transition-transform', open && 'rotate-90')} />
                </button>
                <div className={cn('space-y-0.5', !open && (mini ? 'hidden lg:block' : 'hidden'))}>
                  {g.items.map((i) => (
                    <Link key={i.href} href={i.href} title={i.label} onClick={() => setDrawer(false)} aria-current={isActive(i.href) ? 'page' : undefined}
                      className={cn('group flex items-center gap-3 rounded-lg px-2 py-1.5 text-[15px] transition-colors',
                        isActive(i.href) ? 'bg-brand-50 font-semibold text-brand-700' : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                        mini && 'lg:justify-center')}>
                      <span className={cn('grid size-8 shrink-0 place-items-center rounded-md', isActive(i.href) ? 'bg-brand-600 text-white' : 'text-slate-500 group-hover:bg-white')}>
                        <Icon d={ICONS[i.icon]} />
                      </span>
                      <span className={cn('truncate', mini && 'lg:sr-only')}><T>{i.label}</T></span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {user && (
          <div className={cn('m-3 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2', mini && 'lg:m-2 lg:flex-col lg:border-0 lg:bg-transparent lg:p-0')}>
            <Link href="/profile" title="প্রোফাইল" className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-600 font-semibold uppercase text-white">
              {Array.from(user.name || 'U')[0]}
            </Link>
            <div className={cn('min-w-0 flex-1 leading-tight', mini && 'lg:hidden')}>
              <p className="truncate text-sm font-semibold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500"><T>{roleName}</T></p>
            </div>
            <button type="button" title="লগআউট" aria-label="লগআউট" onClick={async () => { await logout(); router.push('/'); }}
              className="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600">
              <Icon d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9" />
            </button>
          </div>
        )}
      </aside>

      {drawer && <button type="button" aria-label="মেনু বন্ধ করুন" onClick={() => setDrawer(false)} className="fixed inset-0 z-40 bg-black/50 lg:hidden" />}

      <div className={mini ? 'lg:pl-[4.5rem]' : 'lg:pl-64'}>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-slate-200 bg-white px-3 sm:h-16 sm:gap-3 sm:px-6">
          <button type="button" aria-label="মেনু খুলুন" onClick={() => setDrawer(true)} className={cn(iconBtn, 'grid lg:hidden')}>
            <Icon d="M4 7h16M4 12h16M4 17h16" />
          </button>
          <button type="button" aria-label={mini ? 'সাইডবার বড় করুন' : 'সাইডবার ছোট করুন'} onClick={toggleMini} className={cn(iconBtn, 'hidden lg:grid')}>
            <Icon d="M4 5h16v14H4zM9 5v14" />
          </button>
          <p className="min-w-0 truncate text-sm text-slate-500">
            {current && <span className="hidden sm:inline"><T>{current.title}</T> / </span>}
            <span className="font-semibold text-slate-900"><T>{page?.label ?? SITE_NAME}</T></span>
          </p>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/" className="whitespace-nowrap rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"><T>ওয়েবসাইট দেখুন</T></Link>
            <ThemeControls />
          </div>
        </header>
        <main id="main" className="min-w-0 px-3 py-5 sm:px-6">{children}</main>
      </div>
    </div>
  );
}