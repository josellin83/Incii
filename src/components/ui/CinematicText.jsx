import {
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect } from "react";

export default function CinematicText({
  text,
  depth = 10,
  direction = "down",
  delay = 0,
  as: Tag = "h1",
}) {
  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useTransform(mouseX, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(mouseY, [-0.5, 0.5], [-depth, depth]);

  useEffect(() => {
    function move(e) {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    }
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  // Direction-aware animation
  const fromY = direction === "down" ? 80 : -80;

  return (
    <motion.div
      style={{ x, y }}
      initial={{
        scale: 0.6,
        opacity: 0,
        y: fromY,
        filter: "blur(10px)",
      }}
      animate={{
        scale: 1,
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      exit={{
        scale: 1.4,
        opacity: 0,
        y: -fromY,
        filter: "blur(12px)",
      }}
      transition={{
        duration: 1.3,
        delay,
        ease: "easeInOut",
      }}
    >
      <Tag className="cinematic-text">{text}</Tag>
    </motion.div>
  );
}
