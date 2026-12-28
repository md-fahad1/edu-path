import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { DownloadSheet } from '@/components/DownloadSheet';
import { PageTitle } from '@/components/ui';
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

  return (
    <article className="mx-auto max-w-3xl">
      <Breadcrumb items={[{ name: 'গ্রামার', href: '/grammar' }, { name: t.title }]} />
      <PageTitle title={t.title} sub={t.summary} />
      <DownloadSheet />

      {t.rules.map((r) => (
        <section key={r.title} className="mt-8">
          <h2 className="text-lg font-semibold break-after-avoid">{r.title}</h2>
          <p className="text-slate-600">{r.note}</p>
          <ul className="mt-2 divide-y divide-slate-200 border-y border-slate-200">
            {r.examples.map(([from, to], i) => (
              <li key={i} className="break-inside-avoid py-2" lang="en">
                <p>{from}</p>
                <p className="font-semibold text-brand-700">{to}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-10">
        <h2 className="text-lg font-semibold">অনুশীলন</h2>
        <ol className="mt-2 list-decimal space-y-3 pl-5">
          {t.practice.map((p) => (
            <li key={p.q} className="break-inside-avoid" lang="en">
              {p.q}
              <details className="no-print text-sm">
                <summary className="cursor-pointer text-brand-700">উত্তর দেখুন</summary>
                {p.a}
              </details>
            </li>
          ))}
        </ol>
        {/* শুধু ডাউনলোড করা শিটে শেষে উত্তরমালা */}
        <div className="mt-6 hidden print:block">
          <h3 className="font-semibold">উত্তরমালা</h3>
          <ol className="list-decimal pl-5" lang="en">
            {t.practice.map((p) => <li key={p.q}>{p.a}</li>)}
          </ol>
        </div>
      </section>
    </article>
  );
}