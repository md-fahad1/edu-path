'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useTr } from '@/lib/lang';
import { ErrorBox, LinkButton, Loading } from '@/components/ui';

type S = { questions: Record<string, number>; openReports: number; signupsToday: number; users: number; pendingPayments: number; attemptsToday: number; tests: number };

const panel = 'rounded-xl border border-slate-200 bg-white';

export default function AdminHome() {
  const { tr, num } = useTr();
  const isAdmin = useAuth((s) => s.user?.role) === 'ADMIN';
  const { data, error } = useQuery({ queryKey: ['admin-stats'], queryFn: () => api<S>('/admin/stats') });

  if (error) return <ErrorBox message={(error as Error).message} />;
  if (!data) return <Loading label={tr('লোড হচ্ছে…', 'Loading…')} />;

  const q = data.questions;
  const stats = [
    { label: tr('পাবলিশড প্রশ্ন', 'Published questions'), value: q.PUBLISHED ?? 0 },
    { label: tr('ড্রাফট', 'Drafts'), value: q.DRAFT ?? 0, hint: tr('রিভিউ বাকি', 'Waiting for review') },
    { label: tr('রিভিউড', 'Reviewed'), value: q.REVIEWED ?? 0, hint: tr('পাবলিশের অপেক্ষায়', 'Waiting to be published') },
    { label: tr('আর্কাইভ', 'Archived'), value: q.ARCHIVED ?? 0 },
    { label: tr('খোলা রিপোর্ট', 'Open reports'), value: data.openReports },
    { label: tr('আজকের সাইনআপ', 'Sign-ups today'), value: data.signupsToday, hint: `${tr('মোট ইউজার', 'Total users')} ${num(data.users)}` },
    { label: tr('আজকের অ্যাটেম্পট', 'Attempts today'), value: data.attemptsToday },
    { label: tr('পেন্ডিং পেমেন্ট', 'Pending payments'), value: data.pendingPayments },
  ];
  const actions = [
    { href: '/admin/review', label: `${tr('রিভিউ কিউ', 'Review queue')} (${num(q.DRAFT ?? 0)})` },
    { href: '/admin/imports', label: tr('CSV ইমপোর্ট', 'CSV import') },
    { href: '/admin/grammar', label: tr('গ্রামার', 'Grammar') },
    { href: '/admin/tests', label: tr('টেস্ট তৈরি', 'Create a test') },
    ...(isAdmin ? [{ href: '/admin/payments', label: tr('পেমেন্ট অনুমোদন', 'Approve payments') }] : []),
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">{tr('ওভারভিউ', 'Overview')}</h1>
          <p className="text-sm text-slate-500">{tr('আপনার প্ল্যাটফর্মের এক নজরে অবস্থা', 'Your platform at a glance')}</p>
        </div>
        <LinkButton href="/admin/questions/new" size="sm">{tr('+ নতুন প্রশ্ন', '+ New question')}</LinkButton>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={`${panel} p-4`}>
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{num(s.value)}</p>
            {s.hint && <p className="mt-1 text-xs text-slate-500">{s.hint}</p>}
          </div>
        ))}
      </div>

      <div className={`${panel} p-4 sm:p-5`}>
        <h2 className="mb-3 font-semibold text-slate-900">{tr('দ্রুত কাজ', 'Quick actions')}</h2>
        <div className="flex flex-wrap gap-2">
          {actions.map((a) => <LinkButton key={a.href} href={a.href} variant="outline" size="sm">{a.label}</LinkButton>)}
        </div>
        <p className="mt-4 text-sm text-slate-500">
          {tr('প্রশ্ন পাবলিশ করতে পারে শুধু অ্যাডমিন। যে প্রশ্ন লেখে সে নিজে রিভিউ করতে পারে না (অ্যাডমিন ছাড়া)।',
            'Only an admin can publish questions. Authors cannot review their own questions unless they are an admin.')}
        </p>
      </div>
    </div>
  );
}