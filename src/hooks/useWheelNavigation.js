import { useEffect, useRef } from "react";

export function useWheelNavigation(current, setCurrent, total) {
  const isThrottled = useRef(false);

  useEffect(() => {
    function handleWheel(e) {
      if (isThrottled.current) return;

      if (e.deltaY > 0) {
        // Scroll down → next section
        setCurrent((prev) => Math.min(prev + 1, total - 1));
        throttle();
      }

      if (e.deltaY < 0) {
        // Scroll up → previous section
        setCurrent((prev) => Math.max(prev - 1, 0));
        throttle();
      }
    }

    function throttle() {
      isThrottled.current = true;
      setTimeout(() => {
        isThrottled.current = false;
      }, 1200); // match SceneWrapper animation
    }

    window.addEventListener("wheel", handleWheel, { passive: true });

    return () => window.removeEventListener("wheel", handleWheel);
  }, [setCurrent, total]);
}
