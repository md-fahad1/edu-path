'use client';
import { Button } from './ui';

export function DownloadSheet() {
  function download() {
    const root = document.documentElement;
    // dark mode থাকলেও শিট যেন সাদা কাগজে আসে
    if (root.classList.contains('dark')) {
      root.classList.remove('dark');
      window.addEventListener('afterprint', () => root.classList.add('dark'), { once: true });
    }
    window.print();
  }
  return (
    <div className="no-print">
      <Button onClick={download}>শিট ডাউনলোড (PDF)</Button>
    </div>
  );
}