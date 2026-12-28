import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { TOPICS } from '@/lib/grammar';

export const metadata: Metadata = {
  title: 'English Grammar',
  description: 'বাংলায় ব্যাখ্যাসহ English grammar পড়ুন ও শিট ডাউনলোড করুন।',
  alternates: { canonical: '/grammar' },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumb items={[{ name: 'গ্রামার' }]} />

      <header className="mt-4 rounded-2xl bg-brand-700 px-5 py-7 text-white sm:px-10 sm:py-14">
        <h1 className="text-2xl font-bold tracking-tight sm:text-5xl">English Grammar</h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          টপিক বেছে নিয়ে পড়ুন, চাইলে শিট ডাউনলোড করুন।
        </p>
        <p className="mt-4 text-sm text-white/80 sm:mt-6">{TOPICS.length} topics</p>
      </header>

      <ol className="mt-5 grid gap-3 sm:mt-8 sm:gap-4 sm:grid-cols-2">
        {TOPICS.map((t, i) => (
          <li key={t.slug}>
            <Link
              href={`/grammar/${t.slug}`}
              className="group flex h-full gap-3 rounded-xl border border-slate-200 bg-white p-4 active:bg-slate-50 sm:gap-4 sm:p-5 transition-colors hover:border-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              <span
                aria-hidden
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-bold text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white"
              >
                {i + 1}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="break-words text-base font-semibold text-slate-900 sm:text-lg">{t.title}</span>
                <span className="mt-1 text-sm leading-relaxed text-slate-600">{t.summary}</span>
                <span className="mt-auto flex gap-4 pt-4 text-xs font-medium text-slate-500">
                  <span>{t.rules.length} rules</span>
                  <span>{t.practice.length} exercises</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}