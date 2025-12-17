import { useEffect, useRef } from "react";

export function useInertiaScroll(current, setCurrent, total) {
  const isLocked = useRef(false);

  useEffect(() => {
    function onWheel(e) {
      if (isLocked.current) return;

      const direction = e.deltaY > 0 ? 1 : -1;

      isLocked.current = true;

      setCurrent((prev) => {
        const next = prev + direction;
        return Math.max(0, Math.min(next, total - 1));
      });

      // Unlock after animation finishes
      setTimeout(() => {
        isLocked.current = false;
      }, 1200);
    }

    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [setCurrent, total]);
}
