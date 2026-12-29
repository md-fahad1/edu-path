'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { TOPICS } from '@/lib/grammar';
import { LEVELS, type MCQ, type Rule, type Topic } from '@/lib/grammar-api';
import { Button, Card, ErrorBox, Input, PageTitle, Select, Textarea } from '@/components/ui';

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

/** যেকোনো তালিকা: যোগ, এডিট, উপরে-নিচে সরানো, কপি, মুছে ফেলা */
function List<T>({ name, items, create, onChange, render }: {
  name: string; items: T[]; create: () => T; onChange: (v: T[]) => void;
  render: (item: T, set: (v: T) => void) => ReactNode;
}) {
  const move = (i: number, to: number) => {
    const a = [...items];
    [a[i], a[to]] = [a[to], a[i]];
    onChange(a);
  };
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="space-y-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
          <div className="flex flex-wrap items-center gap-2">
            <p className="mr-auto font-semibold">{name} {i + 1}</p>
            <Button size="sm" variant="outline" aria-label="উপরে নিন" disabled={i === 0} onClick={() => move(i, i - 1)}>↑</Button>
            <Button size="sm" variant="outline" aria-label="নিচে নিন" disabled={i === items.length - 1} onClick={() => move(i, i + 1)}>↓</Button>
            <Button size="sm" variant="outline" onClick={() => onChange([...items.slice(0, i + 1), structuredClone(item), ...items.slice(i + 1)])}>কপি</Button>
            <Button size="sm" variant="outline" onClick={() => confirm(`${name} ${i + 1} মুছবেন?`) && onChange(items.filter((_, n) => n !== i))}>মুছুন</Button>
          </div>
          {render(item, (v) => onChange(items.map((x, n) => (n === i ? v : x))))}
        </div>
      ))}
      <Button variant="outline" onClick={() => onChange([...items, create()])}>+ {name} যোগ করুন</Button>
    </div>
  );
}

export default function Page() {
  const isAdmin = useAuth((s) => s.user?.role) === 'ADMIN';
  const [list, setList] = useState<Topic[]>([]);
  const [f, setF] = useState<Topic | null>(null);
  const [query, setQuery] = useState('');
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

  function save() {
    if (!f) return;
    if (!f.title.trim() || !f.slug) return setError('টপিকের নাম ও slug দিন');
    const r = f.rules.findIndex((x) => !x.title.trim());
    if (r >= 0) return setError(`রুল ${r + 1}-এর শিরোনাম দিন`);
    const p = f.practice.findIndex((x) => !x.q.trim() || !x.a.trim());
    if (p >= 0) return setError(`অনুশীলন ${p + 1}-এ প্রশ্ন ও উত্তর দুটোই দিন`);
    const m = f.test.questions.findIndex((x) => !x.q.trim() || x.options.some((o) => !o.trim()));
    if (m >= 0) return setError(`MCQ ${m + 1}-এর প্রশ্ন ও সব অপশন পূরণ করুন`);
    run(() => put({ ...f, rules: f.rules.map((x) => ({ ...x, examples: x.examples.filter(([a]) => a.trim()) })) }));
  }

  const importOld = () => run(async () => {
    for (const t of TOPICS) {
      if (list.some((x) => x.slug === t.slug)) continue;
      await put({ ...newTopic(), slug: t.slug, title: t.title, summary: t.summary, isPublished: true, rules: t.rules, practice: t.practice });
    }
  });

  if (!f) return (
    <div className="space-y-3">
      <PageTitle title="গ্রামার" />
      {error && <ErrorBox message={error} />}
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => { setError(''); setF(newTopic()); }}>+ নতুন টপিক</Button>
        <Button variant="outline" disabled={busy} onClick={importOld}>পুরোনো টপিক ইমপোর্ট</Button>
      </div>
      <Input label="টপিক খুঁজুন" value={query} onChange={(e) => setQuery(e.target.value)} />
      {list.filter((t) => `${t.title} ${t.level}`.toLowerCase().includes(query.toLowerCase())).map((t) => (
        <Card key={t.id} className="flex flex-wrap items-center gap-2">
          <p className="w-full font-semibold sm:w-auto sm:flex-1">{t.title} <span className="text-sm font-normal text-slate-500">({t.level}, {t.isPublished ? 'published' : 'draft'})</span></p>
          <Button size="sm" variant="outline" onClick={() => { setError(''); setF(structuredClone(t)); }}>এডিট</Button>
          {isAdmin && (
            <>
              <Button size="sm" variant="outline" disabled={busy} onClick={() => run(() => put({ ...t, isPublished: !t.isPublished }))}>{t.isPublished ? 'Unpublish' : 'Publish'}</Button>
              <Button size="sm" variant="outline" disabled={busy} onClick={() => confirm(`"${t.title}" পুরো টপিক মুছবেন?`) && run(() => api(`/admin/grammar/${t.id}`, { method: 'DELETE' }))}>মুছুন</Button>
            </>
          )}
        </Card>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <PageTitle title={f.id ? 'টপিক এডিট' : 'নতুন টপিক'} />
      <Card className="grid gap-3 sm:grid-cols-2">
        <Select label="ক্লাস" value={f.level} onChange={(e) => setF({ ...f, level: e.target.value })}>
          {LEVELS.map((l) => <option key={l}>{l}</option>)}
        </Select>
        <Input label="টপিকের নাম" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
        <Input label="Slug (যেমন: right-form-of-verbs)" value={f.slug} onChange={(e) => setF({ ...f, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })} />
        <Input label="সংক্ষিপ্ত বর্ণনা" value={f.summary} onChange={(e) => setF({ ...f, summary: e.target.value })} />
      </Card>

      <h2 className="text-lg font-semibold">রুল</h2>
      <List name="রুল" items={f.rules} create={newRule} onChange={(rules) => setF({ ...f, rules })} render={(r, set) => (
        <>
          <Input label="শিরোনাম" value={r.title} onChange={(e) => set({ ...r, title: e.target.value })} />
          <Select label="বক্সের ধরন" value={r.style || 'note'} onChange={(e) => set({ ...r, style: e.target.value })}>
            <option value="note">সাধারণ</option><option value="box">Formula বক্স</option><option value="tip">টিপস (সবুজ)</option><option value="warning">সতর্কতা (হলুদ)</option>
          </Select>
          <Textarea label="ব্যাখ্যা" rows={5} value={r.note} onChange={(e) => set({ ...r, note: e.target.value })} />
          <List<[string, string]> name="উদাহরণ" items={r.examples} create={() => ['', '']} onChange={(examples) => set({ ...r, examples })} render={([from, to], setEx) => (
            <div className="grid gap-2 sm:grid-cols-2">
              <Input label="মূল বাক্য" value={from} onChange={(e) => setEx([e.target.value, to])} />
              <Input label="পরিবর্তিত বাক্য" value={to} onChange={(e) => setEx([from, e.target.value])} />
            </div>
          )} />
        </>
      )} />

      <h2 className="text-lg font-semibold">অনুশীলন / পরীক্ষা</h2>
      <List name="অনুশীলন" items={f.practice} create={() => ({ q: '', a: '' })} onChange={(practice) => setF({ ...f, practice })} render={(p, set) => (
        <>
          <Input label="প্রশ্ন" value={p.q} onChange={(e) => set({ ...p, q: e.target.value })} />
          <Input label="উত্তর" value={p.a} onChange={(e) => set({ ...p, a: e.target.value })} />
        </>
      )} />

      <h2 className="text-lg font-semibold">মডেল টেস্ট</h2>
      <Input label="সময় (মিনিট)" type="number" min={1} value={f.test.minutes} onChange={(e) => setF({ ...f, test: { ...f.test, minutes: Math.max(1, Number(e.target.value)) } })} />
      <List name="MCQ" items={f.test.questions} create={newMCQ} onChange={(questions) => setF({ ...f, test: { ...f.test, questions } })} render={(m, set) => (
        <>
          <Input label="প্রশ্ন" value={m.q} onChange={(e) => set({ ...m, q: e.target.value })} />
          <p className="text-sm text-slate-500">সঠিক উত্তরের পাশের গোল বাটনে টিক দিন</p>
          {m.options.map((o, n) => (
            <div key={n} className="flex items-center gap-2">
              <input type="radio" aria-label={`অপশন ${n + 1} সঠিক`} checked={m.answer === n} onChange={() => set({ ...m, answer: n })} />
              <div className="min-w-0 flex-1">
                <Input aria-label={`অপশন ${n + 1}`} placeholder={`অপশন ${n + 1}`} value={o} onChange={(e) => set({ ...m, options: m.options.map((x, k) => (k === n ? e.target.value : x)) })} />
              </div>
              <Button size="sm" variant="outline" aria-label="অপশন মুছুন" disabled={m.options.length <= 2}
                onClick={() => set({ ...m, options: m.options.filter((_, k) => k !== n), answer: m.answer === n ? 0 : m.answer > n ? m.answer - 1 : m.answer })}>✕</Button>
            </div>
          ))}
          <Button size="sm" variant="outline" onClick={() => set({ ...m, options: [...m.options, ''] })}>+ অপশন</Button>
        </>
      )} />

      {isAdmin && <label className="flex items-center gap-2"><input type="checkbox" checked={f.isPublished} onChange={(e) => setF({ ...f, isPublished: e.target.checked })} /> Publish</label>}
      {error && <ErrorBox message={error} />}
      <div className="sticky bottom-0 flex gap-2 border-t border-slate-200 bg-white py-3">
        <Button disabled={busy} onClick={save}>{busy ? 'সেভ হচ্ছে…' : 'সেভ করুন'}</Button>
        <Button variant="outline" onClick={() => confirm('সেভ না করা পরিবর্তন হারাবে। ফিরে যাবেন?') && setF(null)}>বাতিল</Button>
      </div>
    </div>
  );
}