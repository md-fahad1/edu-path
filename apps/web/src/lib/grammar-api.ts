import { sapi, sapiOrNull } from './api';

export const LEVELS = ['Class 6', 'Class 7', 'Class 8', 'Class 9-10', 'HSC', 'Admission', 'BCS'];

export type Rule = { title: string; note: string; style?: string; examples: [string, string][] };
export type MCQ = { q: string; options: string[]; answer: number };
export type Topic = {
  id: string; slug: string; level: string; title: string; summary: string; isPublished: boolean;
  rules: Rule[]; practice: { q: string; a: string }[]; test: { minutes: number; questions: MCQ[] };
};

export const getTopics = () => sapi<Topic[]>('/grammar', 60).catch(() => [] as Topic[]);
export const getTopic = (slug: string) => sapiOrNull<Topic>(`/grammar/${encodeURIComponent(slug)}`, 60);