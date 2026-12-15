"use client";

import { useEffect } from "react";
import Lenis from "lenis";

function enableWheelSmoothing() {
  let frame: number | undefined;

  const lenis = new Lenis({
    lerp: 0.16,
    syncTouch: false,
    virtualScroll({ event, deltaX, deltaY }) {
      if (
        event.type !== "wheel" ||
        !event.cancelable ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        Math.abs(deltaX) >= Math.abs(deltaY)
      )
        return false;

      // Discard the remaining travel as soon as the user reverses direction.
      if (deltaY * (lenis.targetScroll - lenis.animatedScroll) < 0) interrupt();

      // Restart the clock after idle time so the first frame doesn't jump.
      if (frame === undefined) {
        lenis.raf(performance.now());
        frame = requestAnimationFrame(advance);
      }
      return true;
    },
  });

  function advance() {
    lenis.raf(performance.now());
    frame =
      lenis.isScrolling === "smooth"
        ? requestAnimationFrame(advance)
        : undefined;
  }

  function interrupt() {
    if (frame === undefined) return;
    cancelAnimationFrame(frame);
    frame = undefined;
    lenis.stop();
    lenis.start();
  }

  // Release the page before keyboard scrolling, dragging or history restoration.
  window.addEventListener("keydown", interrupt);
  window.addEventListener("pointerdown", interrupt, { passive: true });
  window.addEventListener("popstate", interrupt);
  window.addEventListener("pagehide", interrupt);
  return () => {
    window.removeEventListener("keydown", interrupt);
    window.removeEventListener("pointerdown", interrupt);
    window.removeEventListener("popstate", interrupt);
    window.removeEventListener("pagehide", interrupt);
    if (frame !== undefined) cancelAnimationFrame(frame);
    lenis.destroy();
  };
}

export function useSmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia(
      "(any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let disable: (() => void) | undefined;
    function sync() {
      disable?.();
      disable = media.matches ? enableWheelSmoothing() : undefined;
    }
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      disable?.();
    };
  }, []);
}
