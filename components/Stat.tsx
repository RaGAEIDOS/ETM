"use client";

import { useEffect, useState } from "react";

export default function Stat({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <div>
      <div className="editorial-title text-3xl text-white sm:text-4xl" dir="ltr">
        {n.toLocaleString("en-US")}
        {suffix}
      </div>
      <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
        {label}
      </div>
    </div>
  );
}
