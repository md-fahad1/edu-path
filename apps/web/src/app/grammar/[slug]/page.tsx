import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { DownloadSheet } from '@/components/DownloadSheet';
import { TOPICS, getTopic } from '@/lib/grammar';

type P = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => TOPICS.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const t = getTopic((await params).slug);
  return t ? { title: t.title, description: t.summary, alternates: { canonical: `/grammar/${t.slug}` } } : {};
}

export default async function Page({ params }: P) {
  const t = getTopic((await params).slug);
  if (!t) notFound();

  const navLink = 'block rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-brand-700';

  return (
    <article className="mx-auto max-w-5xl print:max-w-none">
      <Breadcrumb items={[{ name: 'গ্রামার', href: '/grammar' }, { name: t.title }]} />

      <header className="mt-4 rounded-2xl bg-brand-700 px-6 py-8 text-white sm:px-10 sm:py-12 print:bg-transparent print:p-0 print:text-slate-900">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/90 print:text-slate-600">{t.summary}</p>
        <p className="mt-5 flex gap-5 text-sm text-white/80 print:hidden">
          <span>{t.rules.length} rules</span>
          <span>{t.practice.length} exercises</span>
        </p>
      </header>

      <div className="no-print mt-4">
        <DownloadSheet />
      </div>

      <div className="mt-8 gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] print:block">
        <div className="space-y-8">
          {t.rules.map((r, n) => (
            <section
              key={r.title}
              id={`rule-${n + 1}`}
              className="scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 bg-white print:overflow-visible"
            >
              <div className="break-inside-avoid break-after-avoid p-5 sm:p-6">
                <h2 className="flex items-start gap-3 text-xl font-semibold text-slate-900">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-sm font-bold text-white">
                    {n + 1}
                  </span>
                  {r.title}
                </h2>
                <p className="mt-4 rounded-r-lg border-l-4 border-brand-700 bg-slate-50 px-4 py-3 leading-loose text-slate-700">
                  {r.note}
                </p>
              </div>

              <ul className="divide-y divide-slate-100 border-t border-slate-200" lang="en">
                {r.examples.map(([from, to], i) => (
                  <li
                    key={i}
                    className="grid break-inside-avoid gap-1 px-5 py-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4 sm:px-6"
                  >
                    <p className="text-slate-600">{from}</p>
                    <span aria-hidden className="hidden text-slate-300 sm:block">→</span>
                    <p className="font-semibold text-brand-700">{to}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section id="practice" className="scroll-mt-24">
            <h2 className="text-xl font-semibold text-slate-900">অনুশীলন</h2>
            <ol className="mt-4 space-y-3" lang="en">
              {t.practice.map((p, i) => (
                <li key={p.q} className="flex break-inside-avoid gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                  <span className="font-bold text-brand-700">{i + 1}.</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-slate-800">{p.q}</p>
                    <details className="no-print mt-2 text-sm">
                      <summary className="w-fit cursor-pointer rounded font-medium text-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700">
                        উত্তর দেখুন
                      </summary>
                      <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 font-medium text-slate-800">{p.a}</p>
                    </details>
                  </div>
                </li>
              ))}
            </ol>

            {/* Answer key, shown only on the printed sheet */}
            <div className="mt-6 hidden print:block">
              <h3 className="font-semibold">উত্তরমালা</h3>
              <ol className="list-decimal pl-5" lang="en">
                {t.practice.map((p) => <li key={p.q}>{p.a}</li>)}
              </ol>
            </div>
          </section>
        </div>

        <aside className="no-print hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24 border-l border-slate-200 pl-3 text-sm">
            <p className="px-3 pb-2 font-semibold text-slate-900">On this page</p>
            {t.rules.map((r, n) => (
              <a key={r.title} href={`#rule-${n + 1}`} className={navLink}>
                {r.title}
              </a>
            ))}
            <a href="#practice" className={navLink}>অনুশীলন</a>
          </nav>
        </aside>
      </div>
    </article>
  );
}