import { useCallback, useEffect, useState } from "react";
import {
  observeElementSize,
  type ObservedElementSize,
} from "../../../visualization/observe-element-size";

const INITIAL_SIZE: ObservedElementSize = Object.freeze({ widthPx: 0, heightPx: 0 });

/** Returns a callback ref and the observed content-box size in CSS pixels. */
export function useObservedElementSize<T extends Element>() {
  const [element, setElement] = useState<T | null>(null);
  const [size, setSize] = useState<ObservedElementSize>(INITIAL_SIZE);

  const ref = useCallback((node: T | null) => {
    setElement(node);
    if (node === null) setSize(INITIAL_SIZE);
  }, []);

  useEffect(() => {
    if (!element || typeof ResizeObserver === "undefined") return;
    return observeElementSize(
      element,
      (callback) => new ResizeObserver((entries) => callback(entries)),
      setSize,
    );
  }, [element]);

  return { ref, size };
}
