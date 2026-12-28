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

// Rule titles in the data already start with "1. ", so strip it to avoid double numbering
const clean = (title: string) => title.replace(/^\d+\.\s*/, '');

export default async function Page({ params }: P) {
  const t = getTopic((await params).slug);
  if (!t) notFound();

  const navLink = 'block rounded-md px-3 py-1.5 text-slate-600 hover:bg-slate-100 hover:text-brand-700';

  return (
    <article className="mx-auto max-w-5xl pb-20 lg:pb-0 print:max-w-none print:pb-0">
      <Breadcrumb items={[{ name: 'গ্রামার', href: '/grammar' }, { name: t.title }]} />

      <header className="mt-4 rounded-2xl bg-brand-700 px-5 py-6 text-white sm:px-10 sm:py-12 print:bg-transparent print:p-0 print:text-slate-900">
        <h1 className="break-words text-2xl font-bold leading-tight tracking-tight sm:text-4xl">{t.title}</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/90 print:text-slate-600">{t.summary}</p>
        <p className="mt-5 flex gap-5 text-sm text-white/80 print:hidden">
          <span>{t.rules.length} rules</span>
          <span>{t.practice.length} exercises</span>
        </p>
      </header>

      <div className="no-print mt-4">
        <DownloadSheet />
      </div>

      <details id="contents" className="no-print mt-4 scroll-mt-24 rounded-xl border border-slate-200 bg-white lg:hidden">
        <summary className="flex min-h-12 cursor-pointer items-center px-4 font-semibold text-slate-900">
          All rules ({t.rules.length})
        </summary>
        <nav aria-label="All rules" className="max-h-[60vh] overflow-y-auto border-t border-slate-200 p-2 text-sm">
          {t.rules.map((r, n) => (
            <a key={r.title} href={`#rule-${n + 1}`} className={`${navLink} py-3`}>
              {n + 1}. {clean(r.title)}
            </a>
          ))}
          <a href="#practice" className={`${navLink} py-3`}>অনুশীলন</a>
        </nav>
      </details>

      <div className="mt-6 gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] print:block">
        <div className="min-w-0 space-y-5 sm:space-y-8">
          {t.rules.map((r, n) => (
            <section
              key={r.title}
              id={`rule-${n + 1}`}
              className="scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 bg-white print:overflow-visible"
            >
              <div className="break-after-avoid p-4 sm:p-6">
                <h2 className="flex items-start gap-3 text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-sm font-bold text-white">
                    {n + 1}
                  </span>
                  <span className="min-w-0 break-words pt-0.5">{clean(r.title)}</span>
                </h2>
                <p className="mt-4 rounded-r-lg border-l-4 border-brand-700 bg-slate-50 px-3 py-3 leading-7 whitespace-pre-line text-slate-700 sm:px-4">
                  {r.note.trim()}
                </p>
              </div>

              <ul className="divide-y divide-slate-100 border-t border-slate-200" lang="en">
                {r.examples.map(([from, to], i) => (
                  <li
                    key={i}
                    className="grid break-inside-avoid gap-2 px-4 py-4 sm:grid-cols-2 sm:items-center sm:gap-4 sm:px-6"
                  >
                    <p className="leading-relaxed text-slate-700">{from}</p>
                    <p className="flex gap-2 rounded-lg bg-slate-100 px-3 py-2 font-semibold leading-relaxed text-brand-700">
                      <span aria-hidden>→</span>
                      <span className="min-w-0">{to}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section id="practice" className="scroll-mt-24">
            <h2 className="text-xl font-semibold text-slate-900">অনুশীলন</h2>
            <ol className="mt-4 space-y-3" lang="en">
              {t.practice.map((p, i) => (
                <li key={p.q} className="flex break-inside-avoid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:gap-4 sm:p-5">
                  <span className="font-bold text-brand-700">{i + 1}.</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-slate-800">{p.q}</p>
                    <details className="no-print mt-2 text-sm">
                      <summary className="w-fit cursor-pointer rounded py-2 font-medium text-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700">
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
          <nav aria-label="On this page" className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto border-l border-slate-200 pl-3 text-sm">
            <p className="px-3 pb-2 font-semibold text-slate-900">On this page</p>
            {t.rules.map((r, n) => (
              <a key={r.title} href={`#rule-${n + 1}`} className={navLink}>
                {clean(r.title)}
              </a>
            ))}
            <a href="#practice" className={navLink}>অনুশীলন</a>
          </nav>
        </aside>
      </div>
      <a
        href="#contents"
        className="no-print fixed bottom-4 right-4 z-20 flex min-h-12 items-center rounded-full bg-slate-900 px-5 text-sm font-semibold text-white shadow-lg lg:hidden"
        style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      >
        All rules
      </a>
    </article>
  );
}