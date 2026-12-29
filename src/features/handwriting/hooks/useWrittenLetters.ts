import { useEffect, useState } from "react";

const millisecondsPerLetter = 38;

export function useWrittenLetters(text: string): string {
  const [writtenCount, setWrittenCount] = useState(0);

  useEffect(startFromFirstLetter, [text]);
  useEffect(writeNextLetter, [text, writtenCount]);

  function startFromFirstLetter() {
    setWrittenCount(0);
  }

  function writeNextLetter() {
    if (writtenCount >= text.length) {
      return undefined;
    }
    const timer = window.setTimeout(addOneLetter, millisecondsPerLetter);

    function addOneLetter() {
      setWrittenCount(writtenCount + 1);
    }

    function cancelTimer() {
      window.clearTimeout(timer);
    }

    return cancelTimer;
  }

  return text.slice(0, writtenCount);
}
