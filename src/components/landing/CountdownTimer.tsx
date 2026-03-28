
"use client"

import { useState, useEffect } from "react";

export const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState<{h: number, m: number, s: number} | null>(null);

  useEffect(() => {
    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = end.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        h: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        m: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        s: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) return <div className="h-12" />;

  return (
    <div className="flex flex-col items-center lg:items-start space-y-2">
      <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Promo ends in:</p>
      <div className="flex gap-4">
        <TimeUnit value={timeLeft.h} label="Hrs" />
        <TimeUnit value={timeLeft.m} label="Min" />
        <TimeUnit value={timeLeft.s} label="Sec" />
      </div>
    </div>
  );
};

const TimeUnit = ({ value, label }: { value: number, label: string }) => (
  <div className="flex flex-col items-center">
    <div className="bg-black text-white px-3 py-2 rounded-lg font-mono font-bold text-xl min-w-[50px] text-center">
      {value.toString().padStart(2, '0')}
    </div>
    <span className="text-[10px] font-bold uppercase mt-1">{label}</span>
  </div>
);
