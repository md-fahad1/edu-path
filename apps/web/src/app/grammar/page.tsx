import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Card, PageTitle } from '@/components/ui';
import { TOPICS } from '@/lib/grammar';

export const metadata: Metadata = {
  title: 'English Grammar',
  description: 'বাংলায় ব্যাখ্যাসহ English grammar পড়ুন ও শিট ডাউনলোড করুন।',
  alternates: { canonical: '/grammar' },
};

export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ name: 'গ্রামার' }]} />
      <PageTitle title="English Grammar" sub="টপিক বেছে নিয়ে পড়ুন, চাইলে শিট ডাউনলোড করুন।" />
      <div className="grid gap-3 sm:grid-cols-2">
        {TOPICS.map((t) => (
          <Link key={t.slug} href={`/grammar/${t.slug}`}>
            <Card className="h-full hover:border-brand-300">
              <p className="font-semibold">{t.title}</p>
              <p className="mt-1 text-sm text-slate-500">{t.summary}</p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}