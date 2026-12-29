import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Empty } from '@/components/ui';
import { LEVELS, getTopics } from '@/lib/grammar-api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'English Grammar',
  description: 'বাংলায় ব্যাখ্যাসহ English grammar পড়ুন ও শিট ডাউনলোড করুন।',
  alternates: { canonical: '/grammar' },
};

export default async function Page() {
  const topics = await getTopics();
  // ক্লাস অনুযায়ী ভাগ; যে ক্লাসে টপিক নেই সেটা দেখাবে না
  const groups = LEVELS.map((level) => ({ level, items: topics.filter((t) => t.level === level) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumb items={[{ name: 'গ্রামার' }]} />

      <header className="mt-4 rounded-2xl bg-brand-700 px-5 py-7 text-white sm:px-10 sm:py-14">
        <h1 className="text-2xl font-bold tracking-tight sm:text-5xl">English Grammar</h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          ক্লাস ও টপিক বেছে নিয়ে পড়ুন, চাইলে শিট ডাউনলোড করুন।
        </p>
        <p className="mt-4 text-sm text-white/80 sm:mt-6">{topics.length} topics</p>
      </header>

      {groups.length === 0 && (
        <div className="mt-6">
          <Empty title="গ্রামার টপিক শীঘ্রই আসছে" hint="একটু পরে আবার দেখুন।" />
        </div>
      )}

      {groups.length > 1 && (
        <nav aria-label="ক্লাস" className="mt-5 flex gap-2 overflow-x-auto pb-1">
          {groups.map((g, i) => (
            <a key={g.level} href={`#level-${i}`} className="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-brand-700">
              {g.level}
            </a>
          ))}
        </nav>
      )}

      {groups.map((g, gi) => (
        <section key={g.level} id={`level-${gi}`} className="mt-6 scroll-mt-24 sm:mt-8">
          <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">{g.level}</h2>
          <ol className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {g.items.map((t, i) => (
              <li key={t.slug}>
                <Link
                  href={`/grammar/${t.slug}`}
                  className="group flex h-full gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-brand-700 active:bg-slate-50 sm:gap-4 sm:p-5"
                >
                  <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-bold text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
                    {i + 1}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="break-words text-base font-semibold text-slate-900 sm:text-lg">{t.title}</span>
                    <span className="mt-1 text-sm leading-relaxed text-slate-600">{t.summary}</span>
                    <span className="mt-auto flex flex-wrap gap-4 pt-4 text-xs font-medium text-slate-500">
                      <span>{t.rules.length} rules</span>
                      <span>{t.practice.length} exercises</span>
                      {t.test.questions.length > 0 && <span>মডেল টেস্ট</span>}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}