'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { TOPICS } from '@/lib/grammar';
import { LEVELS, type MCQ, type Rule, type Topic } from '@/lib/grammar-api';
import { useTr } from '@/lib/lang';
import { Button, ErrorBox, Input, Select, Textarea } from '@/components/ui';
import { BulkGrammar } from '@/components/BulkGrammar';

const newRule = (): Rule => ({ title: '', note: '', style: 'note', examples: [['', '']] });
const newMCQ = (): MCQ => ({ q: '', options: ['', '', '', ''], answer: 0 });
const newTopic = (): Topic => ({
  id: '', slug: '', level: 'HSC', title: '', summary: '', isPublished: false,
  rules: [newRule()], practice: [], test: { minutes: 10, questions: [] },
});
const toBody = (t: Topic) => ({
  slug: t.slug, level: t.level, title: t.title, summary: t.summary, isPublished: t.isPublished,
  content: { rules: t.rules, practice: t.practice, test: t.test },
});

const panel = 'rounded-xl border border-slate-200 bg-white';
const mini = 'rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-40';

function Status({ live }: { live: boolean }) {
  const { tr } = useTr();
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${live ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
      {live ? tr('পাবলিশড', 'Published') : tr('ড্রাফট', 'Draft')}
    </span>
  );
}

/** খোলা-বন্ধ করা যায় এমন তালিকা */
function List<T>({ name, items, create, onChange, label, render }: {
  name: string; items: T[]; create: () => T; onChange: (v: T[]) => void;
  label: (item: T) => string; render: (item: T, set: (v: T) => void) => ReactNode;
}) {
  const { tr, num } = useTr();
  const [open, setOpen] = useState(0);
  const move = (i: number, to: number) => {
    const a = [...items];
    [a[i], a[to]] = [a[to], a[i]];
    onChange(a);
    setOpen(to);
  };
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className={`${panel} overflow-hidden`}>
          <div className="flex flex-wrap items-center gap-2 p-3">
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-w-0 flex-1 basis-48 items-center gap-3 text-left">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-sm font-bold text-brand-700">{num(i + 1)}</span>
              <span className="truncate font-semibold text-slate-900">{label(item) || `${tr('নতুন', 'New')} ${name}`}</span>
              <span aria-hidden className="ml-auto text-slate-400">{open === i ? '▲' : '▼'}</span>
            </button>
            <div className="flex gap-1">
              <button type="button" className={mini} aria-label={tr('উপরে নিন', 'Move up')} disabled={i === 0} onClick={() => move(i, i - 1)}>↑</button>
              <button type="button" className={mini} aria-label={tr('নিচে নিন', 'Move down')} disabled={i === items.length - 1} onClick={() => move(i, i + 1)}>↓</button>
              <button type="button" className={mini} onClick={() => { onChange([...items.slice(0, i + 1), structuredClone(item), ...items.slice(i + 1)]); setOpen(i + 1); }}>{tr('কপি', 'Copy')}</button>
              <button type="button" className={`${mini} text-rose-600`} onClick={() => { if (confirm(tr(`${name} ${num(i + 1)} মুছবেন?`, `Delete ${name} ${i + 1}?`))) { onChange(items.filter((_, n) => n !== i)); setOpen(-1); } }}>{tr('মুছুন', 'Delete')}</button>
            </div>
          </div>
          {open === i && (
            <div className="space-y-4 border-t border-slate-200 p-4">
              {render(item, (v) => onChange(items.map((x, n) => (n === i ? v : x))))}
            </div>
          )}
        </div>
      ))}
      <button type="button" onClick={() => { onChange([...items, create()]); setOpen(items.length); }}
        className="w-full rounded-xl border-2 border-dashed border-slate-300 py-3 font-semibold text-brand-700 hover:bg-brand-50">
        + {tr(`${name} যোগ করুন`, `Add ${name}`)}
      </button>
    </div>
  );
}

export default function Page() {
  const { tr, num } = useTr();
  const isAdmin = useAuth((s) => s.user?.role) === 'ADMIN';
  const [list, setList] = useState<Topic[]>([]);
  const [f, setF] = useState<Topic | null>(null);
  const [original, setOriginal] = useState('');
  const [tab, setTab] = useState<'info' | 'rules' | 'practice' | 'test'>('info');
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('');
  const [status, setStatus] = useState<'all' | 'live' | 'draft'>('all');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = () => api<Topic[]>('/admin/grammar').then(setList).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function run(job: () => Promise<unknown>) {
    setBusy(true); setError('');
    try { await job(); setF(null); await load(); } catch (e: any) { setError(e.message); }
    setBusy(false);
  }
  const put = (t: Topic) => api(t.id ? `/admin/grammar/${t.id}` : '/admin/grammar', { method: t.id ? 'PUT' : 'POST', json: toBody(t) });
  const edit = (t: Topic) => { setError(''); setTab('info'); setOriginal(JSON.stringify(t)); setF(structuredClone(t)); };
  const back = () => {
    if (JSON.stringify(f) === original || confirm(tr('সেভ না করা পরিবর্তন হারাবে। ফিরে যাবেন?', 'Unsaved changes will be lost. Go back?'))) { setError(''); setF(null); }
  };

  function save() {
    if (!f) return;
    const fail = (t: typeof tab, msg: string) => { setTab(t); setError(msg); };
    if (!f.title.trim() || !f.slug) return fail('info', tr('টপিকের নাম ও slug দিন', 'Enter a topic name and slug'));
    const r = f.rules.findIndex((x) => !x.title.trim());
    if (r >= 0) return fail('rules', tr(`রুল ${num(r + 1)}-এর শিরোনাম দিন`, `Rule ${r + 1} needs a title`));
    const p = f.practice.findIndex((x) => !x.q.trim() || !x.a.trim());
    if (p >= 0) return fail('practice', tr(`অনুশীলন ${num(p + 1)}-এ প্রশ্ন ও উত্তর দুটোই দিন`, `Exercise ${p + 1} needs a question and an answer`));
    const m = f.test.questions.findIndex((x) => !x.q.trim() || x.options.some((o) => !o.trim()));
    if (m >= 0) return fail('test', tr(`MCQ ${num(m + 1)}-এর প্রশ্ন ও সব অপশন পূরণ করুন`, `MCQ ${m + 1} needs a question and all options`));
    run(() => put({ ...f, rules: f.rules.map((x) => ({ ...x, examples: x.examples.filter(([a]) => a.trim()) })) }));
  }

  const importOld = () => run(async () => {
    for (const t of TOPICS) {
      if (list.some((x) => x.slug === t.slug)) continue;
      await put({ ...newTopic(), slug: t.slug, title: t.title, summary: t.summary, isPublished: true, rules: t.rules, practice: t.practice });
    }
  });

  if (!f) {
    const live = list.filter((t) => t.isPublished).length;
    const rows = list.filter((t) =>
      t.title.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!level || t.level === level) &&
      (status === 'all' || t.isPublished === (status === 'live')));
    const stats = [
      [tr('মোট টপিক', 'Total topics'), list.length], [tr('পাবলিশড', 'Published'), live],
      [tr('ড্রাফট', 'Drafts'), list.length - live], [tr('মোট রুল', 'Total rules'), list.reduce((n, t) => n + t.rules.length, 0)],
    ] as const;

    return (
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="mr-auto">
            <h1 className="text-2xl font-bold text-slate-900">{tr('গ্রামার', 'Grammar')}</h1>
            <p className="text-sm text-slate-500">{tr('টপিক, রুল, অনুশীলন ও মডেল টেস্ট পরিচালনা করুন', 'Manage topics, rules, exercises and model tests')}</p>
          </div>
          <Button variant="outline" disabled={busy} onClick={importOld}>{tr('পুরোনো টপিক ইমপোর্ট', 'Import old topics')}</Button>
          <BulkGrammar list={list} onDone={load} />
          <Button onClick={() => edit(newTopic())}>{tr('+ নতুন টপিক', '+ New topic')}</Button>
        </div>
        {error && <ErrorBox message={error} />}

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className={`${panel} p-4`}>
              <p className="text-sm text-slate-500">{label}</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{num(value)}</p>
            </div>
          ))}
        </div>

        <div className={`${panel} overflow-hidden`}>
          <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 p-3">
            <input type="search" aria-label={tr('টপিক খুঁজুন', 'Search topics')} placeholder={tr('টপিক খুঁজুন…', 'Search topics…')} value={query} onChange={(e) => setQuery(e.target.value)}
              className="min-w-0 flex-1 basis-56 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm" />
            <select aria-label={tr('ক্লাস', 'Class')} value={level} onChange={(e) => setLevel(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm">
              <option value="">{tr('সব ক্লাস', 'All classes')}</option>
              {LEVELS.map((l) => <option key={l}>{l}</option>)}
            </select>
            <div className="flex rounded-lg bg-slate-100 p-1 text-sm font-medium">
              {([['all', tr('সব', 'All')], ['live', tr('পাবলিশড', 'Published')], ['draft', tr('ড্রাফট', 'Drafts')]] as const).map(([key, text]) => (
                <button key={key} type="button" aria-pressed={status === key} onClick={() => setStatus(key)}
                  className={`rounded-md px-3 py-1 ${status === key ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600'}`}>{text}</button>
              ))}
            </div>
          </div>

          {rows.length === 0 && <p className="px-4 py-12 text-center text-slate-500">{tr('কোনো টপিক পাওয়া যায়নি', 'No topics found')}</p>}
          <ul className="divide-y divide-slate-100">
            {rows.map((t) => (
              <li key={t.id} className="flex flex-wrap items-center gap-3 px-4 py-3 hover:bg-slate-50">
                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 font-bold uppercase text-brand-700">{t.title.charAt(0)}</span>
                <div className="min-w-0 flex-1 basis-48">
                  <p className="truncate font-semibold text-slate-900">{t.title}</p>
                  <p className="text-xs text-slate-500">{t.level}, {num(t.rules.length)} {tr('রুল', 'rules')}, {num(t.practice.length)} {tr('অনুশীলন', 'exercises')}, {num(t.test.questions.length)} MCQ</p>
                </div>
                <Status live={t.isPublished} />
                <div className="flex gap-2">
                  <button type="button" className={`${mini} text-brand-700`} onClick={() => edit(t)}>{tr('এডিট', 'Edit')}</button>
                  {isAdmin && (
                    <>
                      <button type="button" className={mini} disabled={busy} onClick={() => run(() => put({ ...t, isPublished: !t.isPublished }))}>{t.isPublished ? tr('আনপাবলিশ', 'Unpublish') : tr('পাবলিশ', 'Publish')}</button>
                      <button type="button" className={`${mini} text-rose-600`} disabled={busy} onClick={() => confirm(tr(`"${t.title}" পুরো টপিক মুছবেন?`, `Delete the whole topic "${t.title}"?`)) && run(() => api(`/admin/grammar/${t.id}`, { method: 'DELETE' }))}>{tr('মুছুন', 'Delete')}</button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  const tabs = [
    ['info', tr('সাধারণ তথ্য', 'General')], ['rules', `${tr('রুল', 'Rules')} (${num(f.rules.length)})`],
    ['practice', `${tr('অনুশীলন', 'Exercises')} (${num(f.practice.length)})`], ['test', `${tr('মডেল টেস্ট', 'Model test')} (${num(f.test.questions.length)})`],
  ] as const;

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="sticky top-14 z-20 -mx-3 border-b border-slate-200 bg-white px-3 pt-3 sm:top-16 sm:mx-0 sm:rounded-xl sm:border sm:px-4">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={mini} onClick={back}>← {tr('ফিরে যান', 'Back')}</button>
          <h1 className="min-w-0 flex-1 truncate text-lg font-bold text-slate-900">{f.title || tr('নতুন টপিক', 'New topic')}</h1>
          <Status live={f.isPublished} />
          <Button disabled={busy} onClick={save}>{busy ? tr('সেভ হচ্ছে…', 'Saving…') : tr('সেভ করুন', 'Save')}</Button>
        </div>
        <div className="mt-2 flex gap-1 overflow-x-auto">
          {tabs.map(([key, text]) => (
            <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}
              className={`shrink-0 whitespace-nowrap border-b-2 px-3 py-2 text-sm font-semibold ${tab === key ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-500 hover:text-slate-900'}`}>{text}</button>
          ))}
        </div>
      </div>
      {error && <ErrorBox message={error} />}

      {tab === 'info' && (
        <div className={`${panel} grid gap-4 p-4 sm:grid-cols-2 sm:p-6`}>
          <Input label={tr('টপিকের নাম', 'Topic name')} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
          <Select label={tr('ক্লাস', 'Class')} value={f.level} onChange={(e) => setF({ ...f, level: e.target.value })}>
            {LEVELS.map((l) => <option key={l}>{l}</option>)}
          </Select>
          <div className="sm:col-span-2">
            <Input label={tr('Slug (লিংকে যা দেখাবে)', 'Slug (shown in the link)')} value={f.slug} onChange={(e) => setF({ ...f, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })} />
          </div>
          <div className="sm:col-span-2">
            <Textarea label={tr('সংক্ষিপ্ত বর্ণনা', 'Short description')} rows={3} value={f.summary} onChange={(e) => setF({ ...f, summary: e.target.value })} />
          </div>
          {isAdmin && (
            <label className="flex items-center gap-3 sm:col-span-2">
              <input type="checkbox" className="size-5" checked={f.isPublished} onChange={(e) => setF({ ...f, isPublished: e.target.checked })} />
              <span className="font-medium text-slate-900">{tr('ওয়েবসাইটে পাবলিশ করুন', 'Publish on the website')}</span>
            </label>
          )}
        </div>
      )}

      {tab === 'rules' && (
        <List name={tr('রুল', 'rule')} items={f.rules} create={newRule} label={(r) => r.title} onChange={(rules) => setF({ ...f, rules })} render={(r, set) => (
          <>
            <div className="grid gap-4 sm:grid-cols-[1fr_14rem]">
              <Input label={tr('শিরোনাম', 'Title')} value={r.title} onChange={(e) => set({ ...r, title: e.target.value })} />
              <Select label={tr('বক্সের ধরন', 'Box style')} value={r.style || 'note'} onChange={(e) => set({ ...r, style: e.target.value })}>
                <option value="note">{tr('সাধারণ', 'Plain')}</option>
                <option value="box">{tr('ফর্মুলা বক্স', 'Formula box')}</option>
                <option value="tip">{tr('টিপস (সবুজ)', 'Tip (green)')}</option>
                <option value="warning">{tr('সতর্কতা (হলুদ)', 'Warning (yellow)')}</option>
              </Select>
            </div>
            <Textarea label={tr('ব্যাখ্যা', 'Explanation')} rows={5} value={r.note} onChange={(e) => set({ ...r, note: e.target.value })} />
            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-700">{tr('উদাহরণ', 'Examples')}</p>
              {r.examples.map((ex, i) => {
                const change = (side: 0 | 1, value: string) => set({ ...r, examples: r.examples.map((x, n): [string, string] => (n !== i ? x : side === 0 ? [value, x[1]] : [x[0], value])) });
                return (
                  <div key={i} className="grid gap-2 rounded-lg bg-slate-50 p-2 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
                    <Input aria-label={tr('মূল বাক্য', 'Original sentence')} placeholder={tr('মূল বাক্য', 'Original sentence')} value={ex[0]} onChange={(e) => change(0, e.target.value)} />
                    <Input aria-label={tr('পরিবর্তিত বাক্য', 'Changed sentence')} placeholder={tr('পরিবর্তিত বাক্য', 'Changed sentence')} value={ex[1]} onChange={(e) => change(1, e.target.value)} />
                    <button type="button" className={`${mini} text-rose-600`} aria-label={tr('উদাহরণ মুছুন', 'Delete example')} onClick={() => set({ ...r, examples: r.examples.filter((_, n) => n !== i) })}>✕</button>
                  </div>
                );
              })}
              <button type="button" className={`${mini} text-brand-700`} onClick={() => set({ ...r, examples: [...r.examples, ['', '']] })}>{tr('+ উদাহরণ', '+ Example')}</button>
            </div>
          </>
        )} />
      )}

      {tab === 'practice' && (
        <List name={tr('অনুশীলন', 'exercise')} items={f.practice} create={() => ({ q: '', a: '' })} label={(p) => p.q} onChange={(practice) => setF({ ...f, practice })} render={(p, set) => (
          <>
            <Input label={tr('প্রশ্ন', 'Question')} value={p.q} onChange={(e) => set({ ...p, q: e.target.value })} />
            <Input label={tr('উত্তর', 'Answer')} value={p.a} onChange={(e) => set({ ...p, a: e.target.value })} />
          </>
        )} />
      )}

      {tab === 'test' && (
        <>
          <div className={`${panel} p-4`}>
            <Input label={tr('পরীক্ষার সময় (মিনিট)', 'Test time (minutes)')} type="number" min={1} value={f.test.minutes} onChange={(e) => setF({ ...f, test: { ...f.test, minutes: Math.max(1, Number(e.target.value)) } })} />
          </div>
          <List name="MCQ" items={f.test.questions} create={newMCQ} label={(m) => m.q} onChange={(questions) => setF({ ...f, test: { ...f.test, questions } })} render={(m, set) => (
            <>
              <Input label={tr('প্রশ্ন', 'Question')} value={m.q} onChange={(e) => set({ ...m, q: e.target.value })} />
              <p className="text-sm text-slate-500">{tr('সঠিক উত্তরের পাশের গোল বাটনে টিক দিন', 'Select the circle next to the correct answer')}</p>
              {m.options.map((o, n) => (
                <div key={n} className={`flex items-center gap-2 rounded-lg p-2 ${m.answer === n ? 'bg-emerald-50' : 'bg-slate-50'}`}>
                  <input type="radio" className="size-5" aria-label={tr(`অপশন ${num(n + 1)} সঠিক`, `Option ${n + 1} is correct`)} checked={m.answer === n} onChange={() => set({ ...m, answer: n })} />
                  <div className="min-w-0 flex-1">
                    <Input aria-label={`${tr('অপশন', 'Option')} ${num(n + 1)}`} placeholder={`${tr('অপশন', 'Option')} ${num(n + 1)}`} value={o} onChange={(e) => set({ ...m, options: m.options.map((x, k) => (k === n ? e.target.value : x)) })} />
                  </div>
                  <button type="button" className={`${mini} text-rose-600`} aria-label={tr('অপশন মুছুন', 'Delete option')} disabled={m.options.length <= 2}
                    onClick={() => set({ ...m, options: m.options.filter((_, k) => k !== n), answer: m.answer === n ? 0 : m.answer > n ? m.answer - 1 : m.answer })}>✕</button>
                </div>
              ))}
              <button type="button" className={`${mini} text-brand-700`} onClick={() => set({ ...m, options: [...m.options, ''] })}>{tr('+ অপশন', '+ Option')}</button>
            </>
          )} />
        </>
      )}
    </div>
  );
}