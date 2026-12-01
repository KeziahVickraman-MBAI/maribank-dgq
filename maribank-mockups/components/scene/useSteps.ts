"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Step engine for the animated scenes.
 * - `count` steps, numbered 1..count.
 * - `auto[n] = ms`: after reaching step n, move to n + 1 by itself after ms.
 * - `frozen`: start on that step with no timers (used by ?step=N and the exports).
 */
export function useSteps(count: number, auto: Record<number, number> = {}, frozen?: number) {
  const [step, setStep] = useState(frozen ?? 1);
  const [run, setRun] = useState(0); // bumps on replay so keyed animations restart
  const timer = useRef<number | undefined>(undefined);
  const autoRef = useRef(auto);

  const schedule = useCallback(
    (n: number) => {
      window.clearTimeout(timer.current);
      const ms = autoRef.current[n];
      if (frozen == null && ms != null && n < count) timer.current = window.setTimeout(() => go(n + 1), ms);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [count, frozen],
  );
  const go = useCallback(
    (n: number) => {
      const t = Math.max(1, Math.min(count, n));
      setStep(t);
      schedule(t);
    },
    [count, schedule],
  );

  useEffect(() => {
    if (frozen != null) return;
    schedule(1);
    return () => window.clearTimeout(timer.current);
  }, [frozen, schedule]);

  const replay = useCallback(() => {
    setRun((r) => r + 1);
    go(1);
  }, [go]);

  return { step, run, count, go, next: () => go(step + 1), prev: () => go(step - 1), replay, atEnd: step >= count, atStart: step <= 1 };
}
export type Steps = ReturnType<typeof useSteps>;
