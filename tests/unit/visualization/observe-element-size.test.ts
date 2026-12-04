import { describe, expect, it, vi } from "vitest";
import {
  observeElementSize,
  type ElementResizeEntry,
  type ElementResizeObserver,
} from "../../../src/visualization/observe-element-size";

describe("observeElementSize", () => {
  it("reports finite content-box dimensions for the observed element only", () => {
    const element = {} as Element;
    const otherElement = {} as Element;
    let deliver: ((entries: readonly ElementResizeEntry[]) => void) | undefined;
    const observer: ElementResizeObserver = {
      observe: vi.fn(),
      disconnect: vi.fn(),
    };
    const onResize = vi.fn();
    const cleanup = observeElementSize(
      element,
      (callback) => {
        deliver = callback;
        return observer;
      },
      onResize,
    );

    expect(observer.observe).toHaveBeenCalledWith(element);
    deliver?.([{ target: otherElement, contentRect: { width: 900, height: 600 } }]);
    expect(onResize).not.toHaveBeenCalled();

    deliver?.([{ target: element, contentRect: { width: 320, height: 180 } }]);
    expect(onResize).toHaveBeenCalledWith({ widthPx: 320, heightPx: 180 });
    expect(Object.isFrozen(onResize.mock.calls[0]?.[0])).toBe(true);

    deliver?.([{ target: element, contentRect: { width: Number.NaN, height: 180 } }]);
    deliver?.([{ target: element, contentRect: { width: 320, height: -1 } }]);
    expect(onResize).toHaveBeenCalledTimes(1);

    cleanup();
    cleanup();
    expect(observer.disconnect).toHaveBeenCalledTimes(1);
    deliver?.([{ target: element, contentRect: { width: 640, height: 360 } }]);
    expect(onResize).toHaveBeenCalledTimes(1);
  });
});
