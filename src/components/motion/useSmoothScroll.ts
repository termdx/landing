"use client";

import { useEffect, useSyncExternalStore } from "react";

// Keep scrolling native on phones, even if a paired mouse reports a fine pointer.
const scrollMedia =
  "(min-width: 960px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(scrollMedia);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function canEnhanceScroll() {
  return navigator.maxTouchPoints === 0 && window.matchMedia(scrollMedia).matches;
}

export function useScrollMotion() {
  return useSyncExternalStore(subscribe, canEnhanceScroll, () => false);
}

export function useSmoothScroll() {
  const enabled = useScrollMotion();
  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    let disable: (() => void) | undefined;
    // Keep the wheel handler and its stylesheet out of the initial bundle.
    void import("./desktopScroll").then(
      ({ enableWheelSmoothing }) => {
        if (!cancelled && canEnhanceScroll()) disable = enableWheelSmoothing();
      },
      () => {
        // A failed optional download leaves the browser's native scrolling intact.
      },
    );
    return () => {
      cancelled = true;
      disable?.();
    };
  }, [enabled]);
}
