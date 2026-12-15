"use client";

import { useEffect, useState } from "react";

interface CounterProps {
  value: string | number;
  label: string;
}

export default function Counter({ value, label }: CounterProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const target = Number(value) || 0;

  useEffect(() => {
    const duration = 700;
    const startTime = Date.now();
    let rafId = 0;

    function step() {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  const formatted = new Intl.NumberFormat("pt-BR").format(animatedValue);

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#FF9F0A]">{formatted}</div>
      <div className="text-xs sm:text-sm text-white/60 uppercase tracking-wider">{label}</div>
    </div>
  );
}
