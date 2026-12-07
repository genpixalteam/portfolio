"use client";

import { useEffect, useRef, useState } from "react";

interface TypewriterTextProps {
  phrases: string[];
  reducedMotion?: boolean;
  typeSpeedMs?: number;
  deleteSpeedMs?: number;
  pauseMs?: number;
}

export function TypewriterText({
  phrases,
  reducedMotion = false,
  typeSpeedMs = 38,
  deleteSpeedMs = 20,
  pauseMs = 2600,
}: TypewriterTextProps) {
  const safePhrases = phrases.length > 0 ? phrases : [""];
  const containerRef = useRef<HTMLSpanElement>(null);
  const [isInView, setIsInView] = useState(true);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(safePhrases[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = safePhrases[phraseIndex % safePhrases.length];

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !isInView || safePhrases.length === 0) return;

    let timer: number;

    if (!isDeleting && charCount < currentPhrase.length) {
      timer = window.setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, typeSpeedMs);
    } else if (!isDeleting && charCount === currentPhrase.length) {
      timer = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);
    } else if (isDeleting && charCount > 0) {
      timer = window.setTimeout(() => {
        setCharCount((prev) => prev - 1);
      }, deleteSpeedMs);
    } else {
      timer = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % safePhrases.length);
      }, 280);
    }

    return () => window.clearTimeout(timer);
  }, [
    charCount,
    currentPhrase.length,
    deleteSpeedMs,
    isDeleting,
    isInView,
    pauseMs,
    reducedMotion,
    safePhrases.length,
    typeSpeedMs,
  ]);

  const displayedText = reducedMotion
    ? safePhrases[0]
    : currentPhrase.slice(0, charCount);
  const isPaused = !isDeleting && charCount === currentPhrase.length;

  return (
    <span ref={containerRef} className="relative grid grid-cols-1 grid-rows-1">
      {/* Reserve max height across all phrases to prevent any layout shift */}
      {safePhrases.map((phrase) => (
        <span
          key={phrase}
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 select-none"
        >
          {phrase}
        </span>
      ))}

      {/* Active typed text overlay */}
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {displayedText}
        {!reducedMotion && (
          <span
            className={`ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] bg-accent ${
              isPaused ? "animate-pulse" : ""
            }`}
          />
        )}
      </span>
    </span>
  );
}
