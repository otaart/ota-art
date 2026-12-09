'use client';
// 9 Dec 2026, Nini: the copyright line carries the year. The page is prebuilt, so the year is set again
// in the visitor's browser and changes on 1 January by itself, without a new deploy.
import { useEffect, useState } from 'react';

export default function CopyrightYear({ text }: { text: string }) {
  const [year, setYear] = useState(2026);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return <>{text.replace('©', `© ${year}`)}</>;
}
