import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

export default function ParallaxLayer({ children, depth = 10 }) {
  // Mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Transform mouse into subtle movement
  const x = useTransform(mouseX, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(mouseY, [-0.5, 0.5], [-depth, depth]);

  useEffect(() => {
    function handleMouseMove(e) {
      const xPos = e.clientX / window.innerWidth - 0.5;
      const yPos = e.clientY / window.innerHeight - 0.5;

      mouseX.set(xPos);
      mouseY.set(yPos);
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ x, y }}
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 1.2, opacity: 0 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="parallax-layer"
    >
      {children}
    </motion.div>
  );
}
