'use client';

import React, { useState, useEffect, useRef } from 'react';

interface TypewriterTextProps {
  text: string;
  speed?: number; // ms per character
  onComplete?: () => void;
  className?: string;
  skipAnimation?: boolean;
}

export function TypewriterText({
  text,
  speed = 12,
  onComplete,
  className = '',
  skipAnimation = false,
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState(skipAnimation ? text : '');
  const [isCompleted, setIsCompleted] = useState(skipAnimation);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (skipAnimation) {
      setDisplayedText(text);
      setIsCompleted(true);
      onCompleteRef.current?.();
      return;
    }

    let currentIndex = 0;
    setDisplayedText('');
    setIsCompleted(false);

    const interval = setInterval(() => {
      currentIndex++;
      if (currentIndex <= text.length) {
        setDisplayedText(text.slice(0, currentIndex));
      } else {
        clearInterval(interval);
        setIsCompleted(true);
        onCompleteRef.current?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, skipAnimation]);

  return (
    <div className={`whitespace-pre-line ${className}`}>
      <span>{displayedText}</span>
      {!isCompleted && (
        <span className="inline-block w-2 h-3.5 ml-0.5 align-middle bg-accent animate-pulse" />
      )}
    </div>
  );
}
