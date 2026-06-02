"use client";

import { useEffect, useState } from "react";

interface TypingHeadlineProps {
  texts: string[];
  className?: string;
}

export default function TypingHeadline({ texts, className = "" }: TypingHeadlineProps) {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    const delay = deleting ? 50 : charIndex === current.length ? 2000 : 80;

    const timeout = setTimeout(() => {
      if (!deleting && charIndex < current.length) {
        setDisplayText(current.slice(0, charIndex + 1));
        setCharIndex((i) => i + 1);
      } else if (!deleting && charIndex === current.length) {
        setDeleting(true);
      } else if (deleting && charIndex > 0) {
        setDisplayText(current.slice(0, charIndex - 1));
        setCharIndex((i) => i - 1);
      } else {
        setDeleting(false);
        setTextIndex((i) => (i + 1) % texts.length);
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, textIndex, texts]);

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse" style={{ color: "#4fc3f7" }}>|</span>
    </span>
  );
}
