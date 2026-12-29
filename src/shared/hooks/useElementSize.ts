import { useEffect, useState } from "react";
import type { RefObject } from "react";
import type { ElementSize } from "../interfaces/ElementSize";

export function useElementSize(elementRef: RefObject<HTMLElement | null>): ElementSize {
  const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 });

  useEffect(watchElementSize, [elementRef]);

  function watchElementSize() {
    const element = elementRef.current;
    if (element === null) {
      return undefined;
    }
    const observer = new ResizeObserver(handleResize);
    observer.observe(element);

    function handleResize(entries: ResizeObserverEntry[]) {
      const box = entries[0].contentRect;
      setSize({ width: Math.round(box.width), height: Math.round(box.height) });
    }

    function stopWatching() {
      observer.disconnect();
    }

    return stopWatching;
  }

  return size;
}
