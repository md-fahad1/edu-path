'use client';
import { create } from 'zustand';

export type Lang = 'bn' | 'en';

const EN: Record<string, string> = {
  'এইচএসসি': 'HSC', 'বিসিএস': 'BCS', 'ভর্তি পরীক্ষা': 'Admission', 'প্র্যাকটিস': 'Practice',
  'মডেল টেস্ট': 'Model Test', 'গ্রামার': 'Grammar', 'ইন্টারভিউ': 'Interview', 'প্রিমিয়াম': 'Premium',
  'লগইন': 'Log in', 'রেজিস্টার': 'Register', 'লগআউট': 'Log out',
  'ড্যাশবোর্ড': 'Dashboard', 'চ্যালেঞ্জ': 'Challenge', 'লিডারবোর্ড': 'Leaderboard', 'নোটবুক': 'Notebook',
  'বুকমার্ক': 'Bookmarks', 'প্রোফাইল': 'Profile', 'অ্যাডমিন প্যানেল': 'Admin panel',
  'সারসংক্ষেপ': 'Summary', 'কনটেন্ট': 'Content', 'পরিচালনা': 'Management', 'অ্যাকাউন্ট': 'Account',
  'ওভারভিউ': 'Overview', 'প্রশ্ন': 'Questions', 'রিভিউ কিউ': 'Review queue', 'CSV ইমপোর্ট': 'CSV import',
  'টেস্ট': 'Tests', 'ক্যাটালগ': 'Catalog', 'ইউজার': 'Users', 'পেমেন্ট ও প্ল্যান': 'Payments & plans', 'রিপোর্ট': 'Reports',
  'ওয়েবসাইট দেখুন': 'View website', 'ম্যানেজমেন্ট প্যানেল': 'Management panel', 'আমার পড়াশোনা': 'My learning',
  'সুপার অ্যাডমিন': 'Super admin', 'টিচার': 'Teacher', 'শিক্ষার্থী': 'Student',
};

export const useLang = create<{ lang: Lang; setLang: (l: Lang) => void }>((set) => ({
  lang: 'bn',
  setLang: (lang) => {
    set({ lang });
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch {}
  },
}));

/** অনুবাদ না থাকলে বাংলাটাই দেখাবে */
export function useT() {
  const lang = useLang((s) => s.lang);
  return (text: string) => (lang === 'en' ? EN[text] ?? text : text);
}
/** পাতার ভেতরের লেখার জন্য: tr('বাংলা', 'English') */
export function useTr() {
  const lang = useLang((s) => s.lang);
  return {
    tr: (bangla: string, english: string) => (lang === 'en' ? english : bangla),
    num: (n: number) => n.toLocaleString(lang === 'en' ? 'en-US' : 'bn-BD'),
    locale: lang === 'en' ? 'en-GB' : 'bn-BD',
  };
}