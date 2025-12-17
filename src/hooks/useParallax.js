import { useEffect, useState } from "react";
import { useMousePosition } from "./useMousePosition";

export function useParallax(strength = 30) {
  const mouse = useMousePosition();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let raf;

    const animate = () => {
      const x =
        (mouse.current.x / window.innerWidth - 0.5) * strength;
      const y =
        (mouse.current.y / window.innerHeight - 0.5) * strength;

      setOffset({ x, y });
      raf = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(raf);
  }, [strength]);

  return offset;
}
