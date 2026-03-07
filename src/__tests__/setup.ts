import "@testing-library/jest-dom/vitest";

// Mock IntersectionObserver for motion/scroll-based animations
class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | null = null;
  readonly rootMargin: string = "";
  readonly thresholds: ReadonlyArray<number> = [];
  constructor(private callback: IntersectionObserverCallback) {
    // Immediately trigger with all entries as "intersecting"
    setTimeout(() => {
      this.callback(
        [
          { isIntersecting: true, intersectionRatio: 1 },
        ] as IntersectionObserverEntry[],
        this,
      );
    }, 0);
  }
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

globalThis.IntersectionObserver =
  MockIntersectionObserver as unknown as typeof IntersectionObserver;
