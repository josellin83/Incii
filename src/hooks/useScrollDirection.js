import { useEffect, useRef, useState } from "react";

export function useScrollDirection(current) {
  const prev = useRef(current);
  const [direction, setDirection] = useState("down");

  useEffect(() => {
    if (current > prev.current) setDirection("down");
    if (current < prev.current) setDirection("up");
    prev.current = current;
  }, [current]);

  return direction;
}
