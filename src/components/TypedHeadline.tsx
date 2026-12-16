import React, { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/** One styled run of the headline; `break` starts a new line before it. */
export interface TypedSegment {
  text: string;
  className?: string;
  break?: boolean;
  /** Extra content inside the segment (e.g. a decorative underline), shown once it's typed. */
  decoration?: React.ReactNode;
}

const TYPE_MS = 95;
const DELETE_MS = 45;
const HOLD_FULL_MS = 2800;
const HOLD_EMPTY_MS = 500;

/**
 * Types the headline out, holds, deletes it and types it again, in a loop.
 * Every character stays in the layout (untyped ones are just invisible), so the
 * hero never jumps, and the first render is the full text for prerendering/SEO.
 * Screen readers get the plain text once; reduced-motion users get it static.
 */
export const TypedHeadline: React.FC<{ segments: TypedSegment[] }> = ({ segments }) => {
  const total = segments.reduce((n, s) => n + s.text.length, 0);
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(total);
  const [deleting, setDeleting] = useState(true);

  useEffect(() => {
    if (reduced) {
      setShown(total);
      return;
    }
    let delay: number;
    if (deleting) delay = shown === total ? HOLD_FULL_MS : DELETE_MS;
    else delay = shown === 0 ? HOLD_EMPTY_MS : TYPE_MS;

    const timer = window.setTimeout(() => {
      if (deleting) {
        if (shown === 0) setDeleting(false);
        else setShown(shown - 1);
      } else if (shown === total) {
        setDeleting(true);
      } else {
        setShown(shown + 1);
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [shown, deleting, total, reduced]);

  const caret = (
    <span className="relative inline-block w-0 align-baseline" aria-hidden="true">
      <span className="absolute left-0.5 bottom-[0.08em] h-[0.9em] w-[3px] rounded-full bg-[#E5A33D] animate-caret-blink" />
    </span>
  );

  let index = 0;
  return (
    <>
      <span className="sr-only">{segments.map((s) => s.text).join(' ').replace(/\s+/g, ' ')}</span>
      <span aria-hidden="true">
        {shown === 0 && !reduced && caret}
        {segments.map((seg, si) => {
          const start = index;
          index += seg.text.length;
          return (
            <React.Fragment key={si}>
              {seg.break && <br />}
              <span className={`${seg.decoration ? 'relative inline-block w-fit ' : ''}${seg.className ?? ''}`}>
                {seg.text.split('').map((ch, ci) => {
                  const pos = start + ci + 1;
                  return (
                    <React.Fragment key={ci}>
                      <span className={pos <= shown ? undefined : 'invisible'}>{ch}</span>
                      {pos === shown && !reduced && caret}
                    </React.Fragment>
                  );
                })}
                {shown >= index && seg.decoration}
              </span>
            </React.Fragment>
          );
        })}
      </span>
    </>
  );
};
