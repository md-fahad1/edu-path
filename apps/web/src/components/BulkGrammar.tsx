'use client';
import { useState } from 'react';
import { api } from '@/lib/api';
import { LEVELS, type Topic } from '@/lib/grammar-api';
import { useTr } from '@/lib/lang';
import { Button, Card, ErrorBox, Textarea } from './ui';

const SAMPLE = `@topic Right Form of Verbs
class: HSC
slug: right-form-of-verbs
summary: Verb-এর সঠিক রূপ ব্যবহারের নিয়ম।
publish: yes

@rule Universal truth
style: box
চিরন্তন সত্য হলে Present Indefinite হয়।
ex: The sun (rise) in the east. => The sun rises in the east.
ex: Ice (float) on water. => Ice floats on water.

@rule Since + past
style: tip
Since-এর আগে Present Perfect হলে পরে Past Indefinite হয়।
ex: It is long since I (see) you. => It is long since I saw you.

@practice
He (go) to school daily. => He goes to school daily.

@test 5
She ___ a song now. | sing | sings | is singing | sang | 3
`;

type Draft = Omit<Topic, 'id'>;
type Tr = (bangla: string, english: string) => string;

function parse(text: string, tr: Tr) {
  const topics: Draft[] = [];
  const errors: string[] = [];
  let t: Draft | undefined;
  let mode: 'head' | 'rule' | 'practice' | 'test' = 'head';

  text.split('\n').forEach((raw, index) => {
    const line = raw.trim();
    const fail = (bangla: string, english: string) => errors.push(`${tr('লাইন', 'Line')} ${index + 1}: ${tr(bangla, english)}`);
    const tag = line.match(/^@(topic|rule|practice|test)\b\s*(.*)$/);

    if (tag) {
      const [, name, rest] = tag;
      if (name === 'topic') {
        t = { title: rest, slug: rest.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), level: 'HSC', summary: '', isPublished: false, rules: [], practice: [], test: { minutes: 10, questions: [] } };
        topics.push(t);
        mode = 'head';
        if (!rest) fail('@topic-এর পরে নাম দিন', 'Add a name after @topic');
        return;
      }
      if (!t) return fail('আগে @topic দিন', 'Add @topic first');
      mode = name as 'rule' | 'practice' | 'test';
      if (name === 'rule') {
        t.rules.push({ title: rest, note: '', style: 'note', examples: [] });
        if (!rest) fail('@rule-এর পরে শিরোনাম দিন', 'Add a title after @rule');
      }
      if (name === 'test' && Number(rest) > 0) t.test.minutes = Number(rest);
      return;
    }
    if (!t) { if (line) fail('শুরুতে @topic দিন', 'Start with @topic'); return; }

    const rule = t.rules[t.rules.length - 1];
    if (mode === 'rule') {
      const style = line.match(/^style:\s*(.*)$/i);
      const ex = line.match(/^ex:\s*(.*)$/i);
      if (style) {
        if (['note', 'box', 'tip', 'warning'].includes(style[1])) rule.style = style[1];
        else fail('style হবে note, box, tip বা warning', 'style must be note, box, tip or warning');
      } else if (ex) {
        const [a, ...b] = ex[1].split('=>');
        if (!a.trim() || !b.length) fail('উদাহরণ লিখুন: ex: বাক্য => উত্তর', 'Write examples as: ex: sentence => answer');
        else rule.examples.push([a.trim(), b.join('=>').trim()]);
      } else rule.note += `${line}\n`;
      return;
    }
    if (!line) return;

    if (mode === 'head') {
      const [key, ...v] = line.split(':');
      const value = v.join(':').trim();
      if (key === 'class') {
        if (LEVELS.includes(value)) t.level = value;
        else fail(`class হবে: ${LEVELS.join(', ')}`, `class must be one of: ${LEVELS.join(', ')}`);
      } else if (key === 'slug') t.slug = value;
      else if (key === 'summary') t.summary = value;
      else if (key === 'publish') t.isPublished = value.toLowerCase() === 'yes';
      else fail('চেনা যাচ্ছে না', 'Unknown line');
    } else if (mode === 'practice') {
      const [q, ...a] = line.split('=>');
      if (!q.trim() || !a.join('').trim()) fail('লিখুন: প্রশ্ন => উত্তর', 'Write: question => answer');
      else t.practice.push({ q: q.trim(), a: a.join('=>').trim() });
    } else {
      const p = line.split('|').map((x) => x.trim());
      const options = p.slice(1, -1);
      const answer = Number(p[p.length - 1]) - 1;
      if (!p[0] || options.length < 2 || options.some((o) => !o) || !options[answer]) {
        fail('লিখুন: প্রশ্ন | অপশন | অপশন | সঠিক নম্বর', 'Write: question | option | option | correct number');
      } else t.test.questions.push({ q: p[0], options, answer });
    }
  });

  topics.forEach((x, i) => {
    x.rules.forEach((r) => { r.note = r.note.trim(); });
    const where = `${tr('টপিক', 'Topic')} ${i + 1}`;
    if (!/^[a-z0-9-]+$/.test(x.slug)) errors.push(`${where}: ${tr('ইংরেজিতে slug দিন (slug: my-topic)', 'Add an English slug (slug: my-topic)')}`);
    if (topics.findIndex((y) => y.slug === x.slug) !== i) errors.push(`${where}: ${tr('একই slug দুইবার আছে', 'The same slug is used twice')}`);
  });
  return { topics, errors };
}

export function BulkGrammar({ list, onDone }: { list: Topic[]; onDone: () => unknown }) {
  const { tr, num } = useTr();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ saved: number; failed: string[] } | null>(null);
  const { topics, errors } = parse(text, tr);
  const find = (slug: string) => list.find((x) => x.slug === slug);

  async function submit() {
    const updates = topics.filter((t) => find(t.slug)).length;
    if (updates && !confirm(tr(`${num(updates)}টি আগের টপিক পুরোপুরি বদলে যাবে। চালিয়ে যাবেন?`, `Existing topics to be fully replaced: ${updates}. Continue?`))) return;
    setBusy(true); setResult(null);
    const failed: string[] = [];
    for (const [i, t] of topics.entries()) {
      setProgress(i + 1);
      const old = find(t.slug);
      const { rules, practice, test, ...info } = t;
      try {
        await api(old ? `/admin/grammar/${old.id}` : '/admin/grammar', { method: old ? 'PUT' : 'POST', json: { ...info, content: { rules, practice, test } } });
      } catch (e: any) { failed.push(`${t.title}: ${e.message}`); }
    }
    await onDone();
    setBusy(false);
    setResult({ saved: topics.length - failed.length, failed });
    if (!failed.length) setText('');
  }

  if (!open) return <Button variant="outline" onClick={() => setOpen(true)}>{tr('বাল্ক অ্যাড', 'Bulk add')}</Button>;

  return (
    <Card className="order-last w-full space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <p className="mr-auto font-semibold">{tr('বাল্ক অ্যাড', 'Bulk add')}</p>
        <Button size="sm" variant="outline" onClick={() => (!text || confirm(tr('লেখা মুছে নমুনা বসবে। চালিয়ে যাবেন?', 'This replaces your text with the sample. Continue?'))) && setText(SAMPLE)}>{tr('নমুনা বসান', 'Insert sample')}</Button>
        <Button size="sm" variant="outline" onClick={() => setOpen(false)}>{tr('বন্ধ করুন', 'Close')}</Button>
      </div>
      <input type="file" accept=".txt" aria-label={tr('টেক্সট ফাইল বাছুন', 'Choose a text file')} className="block w-full text-sm"
        onChange={async (e) => { const file = e.target.files?.[0]; e.target.value = ''; if (file) setText(await file.text()); }} />
      <Textarea label={tr('ফরম্যাট অনুযায়ী লেখা পেস্ট করুন', 'Paste text in the required format')} rows={16} value={text} onChange={(e) => { setText(e.target.value); setResult(null); }} />

      {errors.length > 0 && <ErrorBox message={errors.slice(0, 5).join(' | ')} />}
      {topics.map((t, i) => (
        <p key={i} className="rounded-lg bg-slate-50 px-3 py-2 text-sm">
          <b>{t.title}</b> ({t.level}): {num(t.rules.length)} {tr('রুল', 'rules')}, {num(t.practice.length)} {tr('অনুশীলন', 'exercises')}, {num(t.test.questions.length)} MCQ, {find(t.slug) ? tr('আপডেট হবে', 'will be updated') : tr('নতুন', 'new')}
        </p>
      ))}
      {busy && <p role="status" className="font-medium">{tr('সেভ হচ্ছে', 'Saving')} {num(progress)}/{num(topics.length)}…</p>}
      {result && (
        <p role="status" className="font-medium">
          {tr('সেভ হয়েছে', 'Saved')}: {num(result.saved)}
          {result.failed.length > 0 && `. ${tr('ব্যর্থ', 'Failed')}: ${result.failed.join('; ')}`}
        </p>
      )}
      <Button disabled={busy || !topics.length || errors.length > 0} onClick={submit}>{tr('সব সেভ করুন', 'Save all')}</Button>
    </Card>
  );
}