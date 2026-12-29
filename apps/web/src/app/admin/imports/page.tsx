'use client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { api } from '@/lib/api';
import { useTr } from '@/lib/lang';
import { trunc } from '@/lib/utils';
import { useTree } from '@/components/admin';
import { Badge, Button, ErrorBox, Select } from '@/components/ui';

type Prev = { total: number; valid: number; rows: { line: number; errors: string[]; text: string }[] };
const SAMPLE = `chapter_slug,topic_slug,question,option_a,option_b,option_c,option_d,correct,explanation,year,source,difficulty
chapter-3-number-system,number-systems,"বাইনারি সংখ্যা পদ্ধতির ভিত্তি কত?","২","৮","১০","১৬",A,"বাইনারিতে শুধু ০ ও ১ ব্যবহৃত হয়।",2022,"ঢাকা বোর্ড ২০২২",EASY`;
const HEAD = 'topic,question,option_a,option_b,option_c,option_d,correct,explanation,year,source,difficulty';
const csvCell = (s: string) => `"${s.replace(/"/g, '""')}"`;

const panel = 'rounded-xl border border-slate-200 bg-white';
const soft = 'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40';

function Step({ n, title, done, children }: { n: string; title: string; done: boolean; children: ReactNode }) {
  return (
    <section className={`${panel} p-4 sm:p-5`}>
      <h2 className="mb-4 flex items-center gap-3 font-semibold text-slate-900">
        <span className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold ${done ? 'bg-emerald-50 text-emerald-700' : 'bg-brand-50 text-brand-700'}`}>
          {done ? '✓' : n}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function ImportsPage() {
  const { tr, num, locale } = useTr();
  const [csv, setCsv] = useState('');
  const [fileName, setFileName] = useState('');
  const [chapterId, setChapterId] = useState('');
  const [prev, setPrev] = useState<Prev | null>(null);
  const [onlyBad, setOnlyBad] = useState(false);
  const [result, setResult] = useState<{ imported: number; failed: number } | null>(null);
  const [err, setErr] = useState('');
  const { chapters } = useTree();
  const qc = useQueryClient();
  const jobs = useQuery({ queryKey: ['jobs'], queryFn: () => api<any[]>('/admin/imports') });
  const body = { csv, defaultChapterId: chapterId || undefined };
  const chapter = chapters.find((c) => c.id === chapterId);

  const reset = () => { setPrev(null); setResult(null); setErr(''); setOnlyBad(false); };
  const preview = useMutation({
    mutationFn: () => api<Prev>('/admin/imports/preview', { method: 'POST', json: body }),
    onSuccess: (r) => { setPrev(r); setErr(''); setResult(null); },
    onError: (e: Error) => setErr(e.message),
  });
  const commit = useMutation({
    mutationFn: () => api<{ imported: number; failed: number }>('/admin/imports/commit', { method: 'POST', json: body }),
    onSuccess: (r) => {
      setResult(r); setPrev(null); setCsv(''); setFileName('');
      qc.invalidateQueries({ queryKey: ['jobs'] });
    },
    onError: (e: Error) => setErr(e.message),
  });
  const busy = preview.isPending || commit.isPending;

  async function onFile(f?: File) {
    if (!f) return;
    reset(); setCsv(await f.text()); setFileName(f.name);
  }

  /** বাছাই করা চ্যাপ্টারের টেমপ্লেট (Excel-এ বাংলা ঠিক রাখতে BOM সহ) */
  function downloadTemplate() {
    if (!chapter) return;
    const row = [csvCell(chapter.topics[0]?.name ?? ''), csvCell('এখানে প্রশ্ন লিখুন'), csvCell('অপশন ক'), csvCell('অপশন খ'), csvCell('অপশন গ'), csvCell('অপশন ঘ'), 'A', csvCell('ব্যাখ্যা (নিজের ভাষায়)'), '', csvCell('ঢাকা বোর্ড ২০২২'), 'MEDIUM'].join(',');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\uFEFF' + HEAD + '\n' + row + '\n'], { type: 'text/csv;charset=utf-8' }));
    a.download = `${chapter.slug}-template.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const bad = prev ? prev.total - prev.valid : 0;

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <div>
        <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">{tr('CSV বাল্ক ইমপোর্ট', 'CSV bulk import')}</h1>
        <p className="text-sm text-slate-500">{tr('সব প্রশ্ন ড্রাফট হিসেবে ঢোকে, সরাসরি পাবলিশ হয় না।', 'All questions are saved as drafts and are never published directly.')}</p>
      </div>
      {err && <ErrorBox message={err} />}
      {result && (
        <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          {tr(`${num(result.imported)}টি প্রশ্ন ড্রাফট হিসেবে ইমপোর্ট হয়েছে, বাদ গেছে ${num(result.failed)}টি। রিভিউ কিউ থেকে যাচাই করুন।`,
            `Imported ${num(result.imported)} questions as drafts, skipped ${num(result.failed)}. Check them in the review queue.`)}
        </p>
      )}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 space-y-4">
          <Step n={num(1)} title={tr('চ্যাপ্টার বাছুন', 'Choose a chapter')} done={!!chapter}>
            <Select aria-label={tr('চ্যাপ্টার', 'Chapter')} value={chapterId} onChange={(e) => { setChapterId(e.target.value); reset(); }}>
              <option value="">{tr('চ্যাপ্টার বাছুন (একটা CSV = একটা চ্যাপ্টার)', 'Choose a chapter (one CSV = one chapter)')}</option>
              {chapters.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </Select>
            <button type="button" className={`${soft} mt-3 w-full sm:w-auto`} disabled={!chapter} onClick={downloadTemplate}>{tr('টেমপ্লেট ডাউনলোড', 'Download template')}</button>
            {chapter && (
              <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm">
                <p className="text-slate-600">{chapter.topics.length
                  ? tr('টপিকের নাম কপি করতে চাপুন:', 'Tap a topic name to copy it:')
                  : tr('এই চ্যাপ্টারে টপিক নেই, topic কলাম ফাঁকা রাখুন।', 'This chapter has no topics, so leave the topic column empty.')}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {chapter.topics.map((t) => (
                    <button key={t.id} type="button" onClick={() => navigator.clipboard?.writeText(t.name)} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs hover:border-brand-500">{t.name}</button>
                  ))}
                </div>
              </div>
            )}
          </Step>

          <Step n={num(2)} title={tr('CSV দিন', 'Add your CSV')} done={!!csv.trim()}>
            <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }}
              className="block cursor-pointer rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center focus-within:border-brand-500 hover:border-brand-500">
              <input type="file" accept=".csv,text/csv" className="sr-only" onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ''; }} />
              <span className="block break-all font-semibold text-brand-700">{fileName || tr('CSV ফাইল বাছুন', 'Choose a CSV file')}</span>
              <span className="block text-sm text-slate-500">{tr('ট্যাপ করুন অথবা ফাইল টেনে এনে ছাড়ুন', 'Tap, or drag and drop a file')}</span>
            </label>
            <div className="mb-2 mt-4 flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-600">{tr('অথবা লেখা পেস্ট করুন', 'Or paste the text')}</p>
              <div className="flex gap-2">
                <button type="button" className={soft} onClick={() => { reset(); setFileName(''); setCsv(SAMPLE); }}>{tr('নমুনা', 'Sample')}</button>
                <button type="button" className={soft} disabled={!csv} onClick={() => { reset(); setFileName(''); setCsv(''); }}>{tr('মুছুন', 'Clear')}</button>
              </div>
            </div>
            <textarea aria-label={tr('CSV কনটেন্ট', 'CSV content')} rows={8} value={csv} placeholder={HEAD} spellCheck={false}
              onChange={(e) => { setCsv(e.target.value); reset(); }}
              className="w-full rounded-lg border border-slate-200 bg-white p-3 font-mono text-sm focus:border-brand-500" />
          </Step>

          <Step n={num(3)} title={tr('যাচাই করে ইমপোর্ট করুন', 'Check and import')} done={!!result}>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button disabled={!csv.trim() || busy} onClick={() => preview.mutate()}>{preview.isPending ? tr('যাচাই হচ্ছে…', 'Checking…') : tr('প্রিভিউ ও যাচাই', 'Preview and check')}</Button>
              {prev && prev.valid > 0 && (
                <Button variant="success" disabled={busy} onClick={() => commit.mutate()}>{commit.isPending ? tr('ইমপোর্ট হচ্ছে…', 'Importing…') : tr(`${num(prev.valid)}টি ইমপোর্ট করুন`, `Import ${num(prev.valid)}`)}</Button>
              )}
            </div>
            {prev && (
              <div className="mt-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                  {([[tr('মোট', 'Total'), prev.total, 'text-slate-900'], [tr('সঠিক', 'Valid'), prev.valid, 'text-emerald-600'], [tr('ত্রুটি', 'Errors'), bad, 'text-rose-600']] as const).map(([label, value, color]) => (
                    <div key={label} className="rounded-lg bg-slate-50 py-2">
                      <p className={`text-xl font-bold ${color}`}>{num(value)}</p>
                      <p className="text-xs text-slate-500">{label}</p>
                    </div>
                  ))}
                </div>
                {bad > 0 && (
                  <label className="mt-3 flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={onlyBad} onChange={(e) => setOnlyBad(e.target.checked)} /> {tr('শুধু ত্রুটিগুলো দেখান', 'Show errors only')}
                  </label>
                )}
                <ul className="mt-3 max-h-96 divide-y divide-slate-100 overflow-y-auto rounded-lg border border-slate-200 text-sm">
                  {prev.rows.filter((r) => !onlyBad || r.errors.length).map((r) => (
                    <li key={r.line} className="flex flex-wrap items-start gap-2 p-3">
                      <span className="text-slate-500">#{num(r.line)}</span>
                      <p className="min-w-0 flex-1 basis-52 break-words">{trunc(r.text, 120)}</p>
                      <div className="flex flex-wrap gap-1">
                        {r.errors.length ? r.errors.map((e) => <Badge key={e} tone="red">{e}</Badge>) : <Badge tone="green">{tr('ঠিক আছে', 'OK')}</Badge>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Step>
        </div>

        <aside className="min-w-0 space-y-4">
          <div className={`${panel} p-4 text-sm`}>
            <h2 className="mb-2 font-semibold text-slate-900">{tr('লেখার নিয়ম', 'Writing rules')}</h2>
            <ul className="list-disc space-y-1.5 pl-5 text-slate-600">
              <li><code>correct</code>: A, B, C {tr('বা', 'or')} D</li>
              <li><code>difficulty</code>: EASY, MEDIUM {tr('বা', 'or')} HARD</li>
              <li>{tr('গণিত', 'Math')}: <code>$x^2$</code>, {tr('রসায়ন', 'Chemistry')}: <code>{'$\\ce{H2O}$'}</code></li>
              <li>{tr('টেমপ্লেটের নমুনা সারিটি মুছে নিজের প্রশ্ন বসান।', 'Replace the sample row in the template with your own questions.')}</li>
            </ul>
          </div>

          <div className={`${panel} p-4`}>
            <h2 className="mb-2 font-semibold text-slate-900">{tr('সাম্প্রতিক ইমপোর্ট', 'Recent imports')}</h2>
            {jobs.data?.length ? (
              <ul className="max-h-96 divide-y divide-slate-100 overflow-y-auto text-sm">
                {jobs.data.map((j) => (
                  <li key={j.id} className="space-y-1 py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-medium">{j.createdBy.name}</span>
                      <Badge tone={j.status === 'COMPLETED' ? 'green' : 'red'}>{j.status}</Badge>
                    </div>
                    <p className="text-xs text-slate-500">{new Date(j.createdAt).toLocaleString(locale)}</p>
                    <p className="text-xs text-slate-500">{tr('সফল', 'Success')} {num(j.successRows)}, {tr('ব্যর্থ', 'Failed')} {num(j.failedRows)}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-4 text-center text-sm text-slate-500">{jobs.isLoading ? tr('লোড হচ্ছে…', 'Loading…') : tr('এখনো কোনো ইমপোর্ট হয়নি।', 'No imports yet.')}</p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}