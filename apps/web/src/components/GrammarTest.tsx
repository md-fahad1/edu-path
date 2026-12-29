'use client';
import { useEffect, useState } from 'react';
import type { Topic } from '@/lib/grammar-api';
import { Button } from './ui';

export function GrammarTest({ test }: { test: Topic['test'] }) {
  const [left, setLeft] = useState<number | null>(null);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (left === null || done) return;
    if (left <= 0) return setDone(true);
    const id = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(id);
  }, [left, done]);

  const start = () => { setPicked({}); setDone(false); setLeft(test.minutes * 60); };
  if (!test.questions.length) return null;
  const score = test.questions.filter((m, i) => picked[i] === m.answer).length;

  return (
    <section className="no-print space-y-4">
      <h2 className="text-xl font-semibold">মডেল টেস্ট</h2>
      {left === null ? <Button onClick={start}>শুরু করুন ({test.minutes} মিনিট)</Button> : (
        <>
          <p className="sticky top-16 z-10 rounded-lg bg-slate-100 px-4 py-2 font-semibold">
            {done ? `স্কোর: ${score}/${test.questions.length}` : `সময় বাকি ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`}
          </p>
          {test.questions.map((m, i) => (
            <fieldset key={i} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="mb-2 font-medium">{i + 1}. {m.q}</p>
              {m.options.map((o, n) => (
                <label key={n} className={`flex min-h-11 items-center gap-3 rounded-lg px-2 ${done && n === m.answer ? 'bg-emerald-50 text-emerald-700' : done && picked[i] === n ? 'bg-rose-50 text-rose-700' : ''}`}>
                  <input type="radio" name={`q${i}`} disabled={done} checked={picked[i] === n} onChange={() => setPicked({ ...picked, [i]: n })} />
                  {o}
                </label>
              ))}
            </fieldset>
          ))}
          <Button onClick={done ? start : () => setDone(true)}>{done ? 'আবার দিন' : 'জমা দিন'}</Button>
        </>
      )}
    </section>
  );
}