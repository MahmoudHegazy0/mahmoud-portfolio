import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  words: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  emptyPauseDuration?: number;
  className?: string;
  cursorClassName?: string;
}

export default function TypewriterText({
  words,
  typingSpeed = 85,
  deletingSpeed = 42,
  pauseDuration = 2200,
  emptyPauseDuration = 350,
  className = '',
  cursorClassName = 'bg-accent',
}: TypewriterTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const key = words.join('|');

  useEffect(() => {
    setWordIndex(0);
    setDisplayed('');
    setIsDeleting(false);
  }, [key]);

  useEffect(() => {
    if (!words.length) return;
    const currentWord = words[wordIndex % words.length];
    let timer: number;

    if (!isDeleting && displayed.length < currentWord.length) {
      timer = window.setTimeout(() => {
        setDisplayed(currentWord.slice(0, displayed.length + 1));
      }, typingSpeed);
    } else if (!isDeleting && displayed.length === currentWord.length) {
      timer = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && displayed.length > 0) {
      timer = window.setTimeout(() => {
        setDisplayed(currentWord.slice(0, displayed.length - 1));
      }, deletingSpeed);
    } else {
      timer = window.setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, emptyPauseDuration);
    }

    return () => window.clearTimeout(timer);
  }, [
    displayed,
    isDeleting,
    wordIndex,
    words,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    emptyPauseDuration,
  ]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className={`ms-1 inline-block h-[0.78em] w-[3px] shrink-0 rounded-full animate-cursor-blink ${cursorClassName}`}
      />
    </span>
  );
}
