import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TypingOptions {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}

export function useTypingEffect({
  words,
  typingSpeed = 80,
  deletingSpeed = 45,
  pauseMs = 1700,
}: TypingOptions): string {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || words.length <= 1) {
      setText(words[0] ?? '');
      return;
    }

    const currentWord = words[wordIndex % words.length];
    let timeoutId: number;

    if (!isDeleting && text === currentWord) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return;
    } else {
      const nextText = isDeleting
        ? currentWord.slice(0, Math.max(0, text.length - 1))
        : currentWord.slice(0, text.length + 1);
      timeoutId = window.setTimeout(
        () => setText(nextText),
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs, prefersReducedMotion]);

  return text;
}
