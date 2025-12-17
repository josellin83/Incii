import { useEffect, useRef } from "react";

export function useKeyboardNavigation(current, setCurrent, total) {
  const isThrottled = useRef(false);

  useEffect(() => {
    function handleKeyDown(e) {
      if (isThrottled.current) return;

      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        setCurrent((prev) => Math.min(prev + 1, total - 1));
        throttle();
      }

      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        setCurrent((prev) => Math.max(prev - 1, 0));
        throttle();
      }
    }

    function throttle() {
      isThrottled.current = true;
      setTimeout(() => {
        isThrottled.current = false;
      }, 1200); // must match animation duration
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setCurrent, total]);
}
