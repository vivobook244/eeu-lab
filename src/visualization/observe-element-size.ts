export interface ObservedElementSize {
  readonly widthPx: number;
  readonly heightPx: number;
}

export interface ElementResizeEntry {
  readonly target: Element;
  readonly contentRect: {
    readonly width: number;
    readonly height: number;
  };
}

export interface ElementResizeObserver {
  observe(target: Element): void;
  disconnect(): void;
}

export type ElementResizeObserverFactory = (
  callback: (entries: readonly ElementResizeEntry[]) => void,
) => ElementResizeObserver;

/** Observes one element's content-box size in CSS pixels. */
export function observeElementSize(
  element: Element,
  createObserver: ElementResizeObserverFactory,
  onResize: (size: ObservedElementSize) => void,
): () => void {
  let active = true;
  const observer = createObserver((entries) => {
    if (!active) return;
    const entry = entries.find((candidate) => candidate.target === element);
    if (!entry) return;

    const { width, height } = entry.contentRect;
    if (!Number.isFinite(width) || width < 0 || !Number.isFinite(height) || height < 0) return;

    onResize(Object.freeze({ widthPx: width, heightPx: height }));
  });

  observer.observe(element);
  return () => {
    if (!active) return;
    active = false;
    observer.disconnect();
  };
}
