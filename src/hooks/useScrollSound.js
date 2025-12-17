import { useEffect } from "react";

export function useScrollSound(current) {
  useEffect(() => {
    const audio = new Audio("/sounds/industrial-click.mp3");
    audio.volume = 0.15;
    audio.play();
  }, [current]);
}
